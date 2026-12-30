-- =====================================================================
-- WallForBizz · Supabase database
-- Run once in Supabase → SQL Editor → New query → paste → Run.
-- Safe to re-run: uses IF NOT EXISTS / OR REPLACE where possible.
--
-- Security model
--   • Row Level Security (RLS) is ON for every table.
--   • Browsers use the public "anon" key and can only touch their own rows.
--   • Money, plans and trial dates are written ONLY by the Cloudflare
--     Worker with the service_role key (never shipped to the browser).
--   • profiles.role = 'admin' unlocks the admin panel.
-- =====================================================================

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------------
-- Settings
-- ---------------------------------------------------------------------
create table if not exists public.app_settings (
  key text primary key,
  value text not null
);
insert into public.app_settings(key, value) values
  ('trial_days','7'), ('grace_days','3'), ('bonus_days','3')
on conflict (key) do nothing;

create or replace function public.setting_int(p_key text, p_default int)
returns int language sql stable as $$
  select coalesce((select value::int from public.app_settings where key = p_key), p_default)
$$;

-- ---------------------------------------------------------------------
-- Profiles (one per auth user)
-- ---------------------------------------------------------------------
create table if not exists public.profiles (
  id               uuid primary key references auth.users(id) on delete cascade,
  email            text not null,
  name             text not null default '' check (char_length(name) <= 60),
  phone            text not null default '' check (phone ~ '^[0-9]{0,10}$'),
  role             text not null default 'user' check (role in ('user','admin')),
  trial_started_at timestamptz not null default now(),
  trial_ends_at    timestamptz not null default now() + interval '7 days',
  bonus_claimed    boolean not null default false,
  notify_email     boolean not null default true,
  notify_whatsapp  boolean not null default false,
  last_reminder    text,
  created_at       timestamptz not null default now()
);

-- New sign-up (Google or email OTP) → profile with a fresh trial
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, name, trial_started_at, trial_ends_at)
  values (
    new.id,
    coalesce(new.email, ''),
    left(coalesce(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name', ''), 60),
    now(),
    now() + make_interval(days => public.setting_int('trial_days', 7))
  )
  on conflict (id) do nothing;
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
$$;

-- ---------------------------------------------------------------------
-- Pages (one per user for now)
-- ---------------------------------------------------------------------
create table if not exists public.reserved_slugs (slug text primary key);
insert into public.reserved_slugs(slug) values
 ('admin'),('api'),('app'),('assets'),('login'),('signup'),('logout'),('help'),('support'),('pricing'),('www'),('demo'),('mail'),
 ('dashboard'),('builder'),('welcome'),('published'),('view'),('addons'),('contact'),('privacy'),('terms'),('refund'),('go'),('review'),
 ('cupid'),('blog'),('about'),('billing'),('account'),('static'),('cdn'),('auth'),('webhook'),('status'),('index'),('404')
on conflict do nothing;
-- "wallforbizz" is left free so you can claim it for your own page
delete from public.reserved_slugs where slug = 'wallforbizz';

create table if not exists public.pages (
  id          uuid primary key default gen_random_uuid(),
  owner       uuid not null unique references auth.users(id) on delete cascade,
  slug        text not null unique check (slug ~ '^[a-z0-9-]{3,30}$'),
  data        jsonb not null default '{}'::jsonb check (pg_column_size(data) < 300000),
  og_image    text check (og_image is null or og_image ~ '^https://'),
  published   boolean not null default false,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create or replace function public.check_slug()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if exists (select 1 from public.reserved_slugs r where r.slug = new.slug) then
    raise exception 'That link is reserved. Try another one.' using errcode = '23505';
  end if;
  new.updated_at := now();
  return new;
end $$;
drop trigger if exists pages_check_slug on public.pages;
create trigger pages_check_slug before insert or update on public.pages
  for each row execute function public.check_slug();

-- ---------------------------------------------------------------------
-- Billing (written only by the Worker / service_role)
-- ---------------------------------------------------------------------
create table if not exists public.subscriptions (
  id                   uuid primary key default gen_random_uuid(),
  user_id              uuid not null references auth.users(id) on delete cascade,
  tier                 text not null check (tier in ('basic','premium')),
  cycle                text not null check (cycle in ('monthly','yearly')),
  currency             text not null default 'INR',
  amount               numeric(10,2) not null default 0,
  status               text not null default 'created'
                       check (status in ('created','authenticated','active','pending','halted','cancelled','completed','expired')),
  provider             text not null default 'razorpay',
  provider_sub_id      text unique,
  current_start        timestamptz,
  current_end          timestamptz,
  cancel_at_period_end boolean not null default false,
  manual               boolean not null default false,
  created_at           timestamptz not null default now(),
  updated_at           timestamptz not null default now()
);
create index if not exists subs_user_idx on public.subscriptions(user_id, status);

create sequence if not exists public.invoice_seq;
create or replace function public.next_invoice_no()
returns text language sql as $$
  select 'WFB-' || to_char(now(), 'YYYY') || '-' || lpad(nextval('public.invoice_seq')::text, 5, '0')
$$;

-- Payments are kept for tax records even if the account is deleted (user_id set null)
create table if not exists public.payments (
  id                  uuid primary key default gen_random_uuid(),
  user_id             uuid references auth.users(id) on delete set null,
  email               text,
  subscription_id     uuid references public.subscriptions(id) on delete set null,
  amount              numeric(10,2) not null,
  currency            text not null default 'INR',
  status              text not null default 'captured',
  method              text,
  provider_payment_id text unique,
  invoice_no          text unique default public.next_invoice_no(),
  description         text,
  created_at          timestamptz not null default now()
);
create index if not exists pay_user_idx on public.payments(user_id, created_at desc);

create table if not exists public.webhook_events (
  id          text primary key,
  event       text not null,
  payload     jsonb,
  received_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- Stats, reviews, notifications, add-ons, message log
-- ---------------------------------------------------------------------
create table if not exists public.page_events (
  id         bigint generated always as identity primary key,
  page_id    uuid not null references public.pages(id) on delete cascade,
  type       text not null check (type in ('view','tap')),
  button     text check (button is null or button ~ '^[a-z]{2,20}$'),
  created_at timestamptz not null default now()
);
create index if not exists ev_page_time_idx on public.page_events(page_id, created_at desc);

create table if not exists public.reviews (
  id         uuid primary key default gen_random_uuid(),
  page_id    uuid not null references public.pages(id) on delete cascade,
  stars      int not null check (stars between 1 and 5),
  text       text not null check (char_length(text) between 5 and 300),
  name       text not null default 'A customer' check (char_length(name) <= 40),
  approved   boolean not null default false,
  hidden     boolean not null default false,
  created_at timestamptz not null default now()
);
alter table public.reviews add column if not exists hidden boolean not null default false;
create index if not exists rev_page_idx on public.reviews(page_id, created_at desc);

create table if not exists public.notifications (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null references auth.users(id) on delete cascade,
  title      text not null,
  body       text not null default '',
  icon       text not null default 'bell',
  kind       text,
  read       boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists notif_user_idx on public.notifications(user_id, created_at desc);

create table if not exists public.addon_requests (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid references auth.users(id) on delete set null,
  items      text[] not null check (array_length(items, 1) between 1 and 12),
  name       text not null check (char_length(name) between 2 and 60),
  business   text not null check (char_length(business) between 2 and 80),
  city       text not null default '' check (char_length(city) <= 60),
  notes      text not null default '' check (char_length(notes) <= 600),
  status     text not null default 'new' check (status in ('new','quoted','won','done','lost')),
  created_at timestamptz not null default now()
);

create table if not exists public.message_log (
  id         bigint generated always as identity primary key,
  user_id    uuid references auth.users(id) on delete set null,
  channel    text not null,            -- email | whatsapp | admin
  to_addr    text,
  template   text,
  status     text not null,            -- sent | failed | skipped
  error      text,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------
alter table public.app_settings   enable row level security;
alter table public.profiles       enable row level security;
alter table public.reserved_slugs enable row level security;
alter table public.pages          enable row level security;
alter table public.subscriptions  enable row level security;
alter table public.payments       enable row level security;
alter table public.webhook_events enable row level security;
alter table public.page_events    enable row level security;
alter table public.reviews        enable row level security;
alter table public.notifications  enable row level security;
alter table public.addon_requests enable row level security;
alter table public.message_log    enable row level security;

-- helper to (re)create policies idempotently
do $$ declare r record; begin
  for r in select policyname, tablename from pg_policies where schemaname = 'public' and policyname like 'wfb_%' loop
    execute format('drop policy %I on public.%I', r.policyname, r.tablename);
  end loop;
end $$;

-- profiles: read/update own (only safe columns, see grants below); admin reads all
create policy wfb_profiles_select on public.profiles for select using (id = auth.uid() or public.is_admin());
create policy wfb_profiles_update on public.profiles for update using (id = auth.uid()) with check (id = auth.uid());
revoke update on public.profiles from anon, authenticated;
grant update (name, phone, notify_email, notify_whatsapp) on public.profiles to authenticated;

-- pages: owner full control of own row; admin can read and (un)publish any
create policy wfb_pages_select on public.pages for select using (owner = auth.uid() or public.is_admin());
create policy wfb_pages_insert on public.pages for insert with check (owner = auth.uid());
create policy wfb_pages_update on public.pages for update using (owner = auth.uid() or public.is_admin()) with check (owner = auth.uid() or public.is_admin());
create policy wfb_pages_delete on public.pages for delete using (owner = auth.uid());
revoke update on public.pages from anon, authenticated;
-- owner is included so supabase upsert (ON CONFLICT DO UPDATE) works; RLS still forces owner = auth.uid()
grant update (owner, slug, data, og_image, published, updated_at) on public.pages to authenticated;

-- billing: read own; admin reads all; writes only via service_role (bypasses RLS)
create policy wfb_subs_select on public.subscriptions for select using (user_id = auth.uid() or public.is_admin());
create policy wfb_pay_select  on public.payments      for select using (user_id = auth.uid() or public.is_admin());

-- page events: anyone can log a view/tap for a PUBLISHED page; owner reads own
create or replace function public.page_is_public(p_page uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.pages where id = p_page and published)
$$;
create policy wfb_ev_insert on public.page_events for insert to anon, authenticated
  with check (public.page_is_public(page_id));
create policy wfb_ev_select on public.page_events for select
  using (exists (select 1 from public.pages p where p.id = page_id and (p.owner = auth.uid() or public.is_admin())));

-- reviews: owner reads/approves; new reviews come in through add_review()
create policy wfb_rev_select on public.reviews for select
  using (exists (select 1 from public.pages p where p.id = page_id and (p.owner = auth.uid() or public.is_admin())));
create policy wfb_rev_update on public.reviews for update
  using (exists (select 1 from public.pages p where p.id = page_id and p.owner = auth.uid()));
create policy wfb_rev_delete on public.reviews for delete
  using (exists (select 1 from public.pages p where p.id = page_id and p.owner = auth.uid()));
revoke update on public.reviews from anon, authenticated;
grant update (approved, hidden) on public.reviews to authenticated;

-- notifications: read own, mark own as read
create policy wfb_notif_select on public.notifications for select using (user_id = auth.uid());
create policy wfb_notif_update on public.notifications for update using (user_id = auth.uid()) with check (user_id = auth.uid());
revoke update on public.notifications from anon, authenticated;
grant update (read) on public.notifications to authenticated;

-- add-on requests: anyone can send (logged in → tied to them); read own; admin manages
create policy wfb_ao_insert on public.addon_requests for insert to anon, authenticated
  with check (user_id is null or user_id = auth.uid());
create policy wfb_ao_select on public.addon_requests for select using (user_id = auth.uid() or public.is_admin());
create policy wfb_ao_update on public.addon_requests for update using (public.is_admin()) with check (public.is_admin());

create policy wfb_msg_select on public.message_log for select using (public.is_admin());
-- app_settings, reserved_slugs, webhook_events: no policies → service_role only

-- ---------------------------------------------------------------------
-- Functions the browser calls (supabase.rpc)
-- ---------------------------------------------------------------------

-- Plan / trial state of a user: active | trial | grace | paused
create or replace function public.user_state(p_user uuid)
returns table(status text, tier text, cycle text)
language sql stable security definer set search_path = public as $$
  with s as (
    select tier, cycle from public.subscriptions
    where user_id = p_user and status in ('active','authenticated','pending') and current_end > now()
    order by created_at desc limit 1
  ), p as (select trial_ends_at from public.profiles where id = p_user)
  select
    case when exists (select 1 from s) then 'active'
         when (select trial_ends_at from p) > now() then 'trial'
         when (select trial_ends_at from p) + make_interval(days => public.setting_int('grace_days', 3)) > now() then 'grace'
         else 'paused' end,
    (select tier from s), (select cycle from s)
$$;
revoke execute on function public.user_state(uuid) from anon, authenticated;

create or replace function public.slug_available(p_slug text)
returns boolean language sql stable security definer set search_path = public as $$
  select p_slug ~ '^[a-z0-9-]{3,30}$'
     and not exists (select 1 from public.reserved_slugs where slug = p_slug)
     and not exists (select 1 from public.pages where slug = p_slug and owner is distinct from auth.uid())
$$;

-- Public page for the viewer / Worker: only published pages, plus plan state and approved reviews
create or replace function public.get_public_page(p_slug text)
returns jsonb language sql stable security definer set search_path = public as $$
  select jsonb_build_object(
    'id', p.id, 'slug', p.slug, 'data', p.data, 'og_image', p.og_image,
    'status', st.status, 'tier', st.tier, 'cycle', st.cycle,
    'reviews', coalesce((select jsonb_agg(jsonb_build_object('stars', r.stars, 'text', r.text, 'name', r.name))
                         from (select * from public.reviews where page_id = p.id and approved order by created_at desc limit 3) r), '[]'::jsonb)
  )
  from public.pages p cross join lateral public.user_state(p.owner) st
  where p.slug = lower(p_slug) and p.published
$$;

-- Visits and taps for the dashboard (owner or admin only)
create or replace function public.page_stats(p_page uuid, p_days int default 7)
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare d int := least(greatest(p_days, 1), 90); res jsonb;
begin
  if not exists (select 1 from public.pages where id = p_page and (owner = auth.uid() or public.is_admin())) then
    raise exception 'Not allowed';
  end if;
  with days as (
    select (current_date - g)::date as day from generate_series(d - 1, 0, -1) g
  ), v as (
    select created_at::date as day, count(*) n from public.page_events
    where page_id = p_page and type = 'view' and created_at >= current_date - (d - 1) group by 1
  ), t as (
    select button, count(*) n from public.page_events
    where page_id = p_page and type = 'tap' and created_at >= current_date - (d - 1) group by 1
  )
  select jsonb_build_object(
    'days',  (select jsonb_agg(jsonb_build_object('d', days.day, 'v', coalesce(v.n, 0)) order by days.day) from days left join v using (day)),
    'views', (select coalesce(sum(n), 0) from v),
    'taps',  coalesce((select jsonb_object_agg(button, n) from t where button is not null), '{}'::jsonb)
  ) into res;
  return res;
end $$;

-- Customers post reviews without an account (rate-limited per page)
create or replace function public.add_review(p_slug text, p_stars int, p_text text, p_name text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare pg public.pages; r public.reviews;
begin
  select * into pg from public.pages where slug = lower(p_slug) and published;
  if pg.id is null then raise exception 'Page not found'; end if;
  if (select count(*) from public.reviews where page_id = pg.id and created_at > now() - interval '1 day') >= 30 then
    raise exception 'Too many reviews today. Please try tomorrow.';
  end if;
  insert into public.reviews(page_id, stars, text, name)
  values (pg.id, least(greatest(coalesce(p_stars, 5), 1), 5), left(trim(p_text), 300), left(coalesce(nullif(trim(p_name), ''), 'A customer'), 40))
  returning * into r;
  insert into public.notifications(user_id, title, body, icon, kind)
  values (pg.owner, 'New review waiting', r.name || ' gave you ' || r.stars || '★. Approve it to show it on your wall.', 'star', 'review');
  return jsonb_build_object('id', r.id, 'stars', r.stars, 'text', r.text, 'name', r.name);
end $$;

-- Finish the setup checklist → 3 extra trial days (once, only while not paying)
create or replace function public.claim_setup_bonus()
returns boolean language plpgsql security definer set search_path = public as $$
declare n int;
begin
  update public.profiles
     set bonus_claimed = true,
         trial_ends_at = trial_ends_at + make_interval(days => public.setting_int('bonus_days', 3))
   where id = auth.uid() and not bonus_claimed and trial_ends_at > now()
     and not exists (select 1 from public.subscriptions s where s.user_id = auth.uid() and s.status = 'active');
  get diagnostics n = row_count;
  return n > 0;
end $$;

-- ---------------------------------------------------------------------
-- Admin functions
-- ---------------------------------------------------------------------
create or replace function public.admin_overview()
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare res jsonb;
begin
  if not public.is_admin() then raise exception 'Admins only'; end if;
  select jsonb_build_object(
    'users', coalesce((select jsonb_agg(u order by u->>'created_at' desc) from (
        select to_jsonb(pr) || jsonb_build_object(
          'state', (select status from public.user_state(pr.id)),
          'page',  (select jsonb_build_object('id', p.id, 'slug', p.slug, 'published', p.published) from public.pages p where p.owner = pr.id),
          'sub',   (select to_jsonb(s) from public.subscriptions s where s.user_id = pr.id and s.status = 'active' and s.current_end > now() order by s.created_at desc limit 1)
        ) u from public.profiles pr) x), '[]'::jsonb),
    'pages', coalesce((select jsonb_agg(jsonb_build_object(
        'id', p.id, 'slug', p.slug, 'name', p.data->'biz'->>'name', 'published', p.published, 'updated_at', p.updated_at,
        'owner', (select email from public.profiles where id = p.owner),
        'views', (select count(*) from public.page_events e where e.page_id = p.id and e.type = 'view')
      ) order by p.updated_at desc) from public.pages p), '[]'::jsonb),
    'payments', coalesce((select jsonb_agg(to_jsonb(y) order by y.created_at desc) from (select * from public.payments order by created_at desc limit 500) y), '[]'::jsonb),
    'addons', coalesce((select jsonb_agg(to_jsonb(a) order by a.created_at desc) from public.addon_requests a), '[]'::jsonb),
    'totals', jsonb_build_object(
      'users', (select count(*) from public.profiles),
      'published', (select count(*) from public.pages where published),
      'trials', (select count(*) from public.profiles pr where (select status from public.user_state(pr.id)) = 'trial'),
      'active', (select count(distinct user_id) from public.subscriptions where status = 'active' and current_end > now()),
      'mrr', (select coalesce(round(sum(case when cycle = 'yearly' then amount / 12 else amount end)), 0) from public.subscriptions where status = 'active' and current_end > now() and not manual),
      'revenue', (select coalesce(sum(amount), 0) from public.payments where status = 'captured')
    )
  ) into res;
  return res;
end $$;

create or replace function public.admin_set_plan(p_user uuid, p_tier text, p_cycle text default 'monthly')
returns boolean language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'Admins only'; end if;
  update public.subscriptions set status = 'cancelled', updated_at = now()
   where user_id = p_user and manual and status = 'active';
  if p_tier is not null and p_tier <> '' then
    insert into public.subscriptions(user_id, tier, cycle, amount, status, provider, current_start, current_end, manual)
    values (p_user, p_tier, coalesce(p_cycle, 'monthly'), 0, 'active', 'manual', now(),
            now() + case when p_cycle = 'yearly' then interval '365 days' else interval '30 days' end, true);
  end if;
  return true;
end $$;

-- ---------------------------------------------------------------------
-- Worker-only helpers (service_role)
-- ---------------------------------------------------------------------
-- Who needs a reminder today: d2 (2 days left) · d0 (ends today) · paused (grace over)
create or replace function public.due_reminders()
returns table(user_id uuid, email text, name text, phone text, notify_email boolean, notify_whatsapp boolean, kind text, views bigint)
language sql stable security definer set search_path = public as $$
  with base as (
    select pr.*, (select status from public.user_state(pr.id)) st,
           extract(epoch from (pr.trial_ends_at - now())) / 86400.0 as days_left
    from public.profiles pr
  )
  select b.id, b.email, b.name, b.phone, b.notify_email, b.notify_whatsapp,
         case when b.st = 'trial' and b.days_left between 1 and 2 then 'd2'
              when b.st = 'trial' and b.days_left < 1 then 'd0'
              when b.st = 'paused' then 'paused' end as kind,
         (select count(*) from public.page_events e join public.pages p on p.id = e.page_id where p.owner = b.id and e.type = 'view')
  from base b
  where b.st <> 'active'
    and exists (select 1 from public.pages p where p.owner = b.id)
    and (case when b.st = 'trial' and b.days_left between 1 and 2 then 'd2'
              when b.st = 'trial' and b.days_left < 1 then 'd0'
              when b.st = 'paused' then 'paused' end) is distinct from null
    and (case when b.st = 'trial' and b.days_left between 1 and 2 then 'd2'
              when b.st = 'trial' and b.days_left < 1 then 'd0'
              when b.st = 'paused' then 'paused' end) is distinct from b.last_reminder
$$;
revoke execute on function public.due_reminders() from anon, authenticated;
revoke execute on function public.next_invoice_no() from anon, authenticated;

-- ---------------------------------------------------------------------
-- Storage: public bucket "media" — users write only inside their own folder
-- ---------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('media', 'media', true, 15728640,
        array['image/png','image/jpeg','image/webp','image/gif','video/mp4','video/webm'])
on conflict (id) do update set public = true, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists wfb_media_insert on storage.objects;
drop policy if exists wfb_media_update on storage.objects;
drop policy if exists wfb_media_delete on storage.objects;
drop policy if exists wfb_media_select on storage.objects;
create policy wfb_media_insert on storage.objects for insert to authenticated
  with check (bucket_id = 'media' and (storage.foldername(name))[1] = auth.uid()::text);
create policy wfb_media_update on storage.objects for update to authenticated
  using (bucket_id = 'media' and (storage.foldername(name))[1] = auth.uid()::text);
create policy wfb_media_select on storage.objects for select to authenticated
  using (bucket_id = 'media' and (storage.foldername(name))[1] = auth.uid()::text);
create policy wfb_media_delete on storage.objects for delete to authenticated
  using (bucket_id = 'media' and (storage.foldername(name))[1] = auth.uid()::text);

-- ---------------------------------------------------------------------
-- After your first login, make yourself admin:
--   update public.profiles set role = 'admin' where email = 'wallforbizz@gmail.com';
-- ---------------------------------------------------------------------
