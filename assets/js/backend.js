/* =====================================================================
   WallForBizz · BACKEND ADAPTER
   One API for the app, two implementations:
     • DEMO  — a small database in localStorage. Login, OTP, payments,
               emails and WhatsApp are simulated so every flow works now.
     • LIVE  — Supabase (auth, database, storage) + Razorpay Checkout +
               your Cloudflare Worker (payments, webhooks, notifications).
   The app only calls WFB.* — it never talks to Supabase directly.
   ===================================================================== */
(function () {
  const C = window.WFB_CONFIG || {};
  const LIVE = !!(C.SUPABASE_URL && C.SUPABASE_ANON_KEY && !C.FORCE_DEMO);
  const DAY = 864e5;
  const ROOT = location.href.replace(/[#?].*$/, '').replace(/[^\/]*$/, '');
  const now = () => new Date().toISOString();
  const rid = (p = '') => p + Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
  const RESERVED = ['admin', 'api', 'app', 'assets', 'login', 'signup', 'logout', 'help', 'support', 'pricing', 'www', 'demo', 'mail',
    'dashboard', 'builder', 'welcome', 'published', 'view', 'addons', 'contact', 'privacy', 'terms', 'refund', 'go', 'review',
    'cupid', 'blog', 'about', 'billing', 'account', 'static', 'cdn', 'auth', 'webhook', 'status', 'index', '404'];
  const PRICES = { INR: { basic: { monthly: 99, yearly: 999 }, premium: { monthly: 199, yearly: 1999 } }, USD: { basic: { monthly: 3, yearly: 29 }, premium: { monthly: 5, yearly: 49 } } };
  const money = (n, cur = 'INR') => (cur === 'USD' ? '$' : '₹') + Number(n).toLocaleString(cur === 'USD' ? 'en-US' : 'en-IN');

  /* Message templates: same wording the Worker sends in LIVE mode */
  const T = {
    welcome: n => ({ title: 'Welcome to WallForBizz', body: `Hi ${n || 'there'}, your 7-day free trial has started. Build your page and share the link with customers.`, icon: 'spark' }),
    otp: c => ({ title: 'Your WallForBizz login code', body: `Your code is ${c}. It expires in 10 minutes. If you didn’t ask for this, ignore this email.`, icon: 'mail' }),
    published: (name, link) => ({ title: 'Your page is live', body: `${name} is now online: ${link}. Add it to your Instagram bio and WhatsApp status.`, icon: 'check' }),
    trialLeft: (d, v) => ({ title: `${d} day${d === 1 ? '' : 's'} left in your trial`, body: `Your page got ${v} visits so far. Keep it live from ₹99/month.`, icon: 'clock' }),
    trialEnd: () => ({ title: 'Your free trial ends today', body: 'Pick Basic or Premium to keep your page live. Your page stays up for 3 more days.', icon: 'clock' }),
    paused: () => ({ title: 'Your page is paused', body: 'Customers now see a “resting” page. Choose a plan and everything comes back instantly.', icon: 'lock' }),
    paid: (amt, tier, cycle, inv) => ({ title: `Payment received · ${amt}`, body: `Thanks! You’re on ${tier} (${cycle}). Receipt ${inv} is in your account.`, icon: 'crown' }),
    failed: () => ({ title: 'Payment didn’t go through', body: 'We’ll retry automatically. Update your UPI or card in Account → Plan to avoid a pause.', icon: 'bell' }),
    cancelled: end => ({ title: 'Subscription cancelled', body: `Your page stays on your current plan until ${end}.`, icon: 'bell' }),
    addon: items => ({ title: 'Add-on request sent', body: `We got your request for: ${items}. We’ll reply on WhatsApp with a price.`, icon: 'gift' })
  };

  /* ------------------------------------------------------------------
     DEMO implementation (localStorage database)
     ------------------------------------------------------------------ */
  const DBK = 'wfb-db', SK = 'wfb-session';
  const TABLES = ['users', 'profiles', 'pages', 'subscriptions', 'payments', 'page_events', 'reviews', 'notifications', 'addon_requests', 'outbox', 'otps'];
  const db = {
    load() { let d = null; try { d = JSON.parse(localStorage.getItem(DBK) || 'null') } catch (e) { } d = d || {}; TABLES.forEach(t => { if (!Array.isArray(d[t])) d[t] = [] }); return d },
    save(d) { try { localStorage.setItem(DBK, JSON.stringify(d)) } catch (e) { /* storage full: drop old events */ d.page_events = d.page_events.slice(-500); d.outbox = d.outbox.slice(-100); try { localStorage.setItem(DBK, JSON.stringify(d)) } catch (e2) { } } },
    tx(fn) { const d = db.load(); const r = fn(d); db.save(d); return r }
  };
  const wait = (ms = 250) => new Promise(r => setTimeout(r, ms));
  const sessionUser = () => { try { return JSON.parse(localStorage.getItem(SK) || 'null') } catch (e) { return null } };
  const need = () => { const u = sessionUser(); if (!u) throw new Error('Please log in again.'); return u };

  function demoMail(d, to, channel, msg) {
    d.outbox.unshift({ id: rid('m_'), to, channel, subject: msg.title, body: msg.body, created_at: now() });
    d.outbox = d.outbox.slice(0, 200);
  }
  function demoNotify(d, userId, msg, channels = ['inapp', 'email']) {
    const u = d.users.find(x => x.id === userId), p = d.profiles.find(x => x.id === userId) || {};
    if (channels.includes('inapp')) d.notifications.unshift({ id: rid('n_'), user_id: userId, title: msg.title, body: msg.body, icon: msg.icon || 'bell', read: false, created_at: now() });
    if (channels.includes('email') && u && p.notify_email !== false) demoMail(d, u.email, 'email', msg);
    if (channels.includes('whatsapp') && p.phone && p.notify_whatsapp) demoMail(d, '+91 ' + p.phone, 'whatsapp', msg);
  }
  function demoLogin(d, email, name, provider) {
    email = email.trim().toLowerCase();
    let u = d.users.find(x => x.email === email), fresh = false;
    if (!u) {
      fresh = true;
      u = { id: rid('u_'), email, name: name || email.split('@')[0], provider, created_at: now() };
      d.users.push(u);
      d.profiles.push({ id: u.id, email, name: u.name, phone: '', role: d.users.length === 1 ? 'admin' : 'user', trial_started_at: now(), trial_ends_at: new Date(Date.now() + (C.TRIAL_DAYS || 7) * DAY).toISOString(), bonus_claimed: false, notify_email: true, notify_whatsapp: false, created_at: now() });
      demoNotify(d, u.id, T.welcome(u.name));
    } else if (name && !u.name) u.name = name;
    const s = { id: u.id, email: u.email, name: u.name, provider };
    localStorage.setItem(SK, JSON.stringify(s));
    return { user: s, isNew: fresh };
  }

  const Demo = {
    mode: 'demo',
    async init() { },
    auth: {
      async session() { return sessionUser() },
      async sendOtp(email, name) {
        await wait(400);
        const code = String(Math.floor(Math.random() * 9e5) + 1e5).slice(0, C.OTP_LENGTH || 6);
        db.tx(d => { d.otps = d.otps.filter(o => o.email !== email.toLowerCase()); d.otps.push({ email: email.toLowerCase(), code, name, exp: Date.now() + 10 * 6e4, tries: 0 }); demoMail(d, email, 'email', T.otp(code)) });
        return { demoCode: code };
      },
      async verifyOtp(email, code) {
        await wait(300);
        return db.tx(d => {
          const o = d.otps.find(x => x.email === email.toLowerCase());
          if (!o) throw new Error('Code expired. Tap “Resend code”.');
          if (Date.now() > o.exp) { d.otps = d.otps.filter(x => x !== o); throw new Error('Code expired. Tap “Resend code”.') }
          if (o.code !== code) { o.tries++; if (o.tries >= 5) d.otps = d.otps.filter(x => x !== o); throw new Error('That code is wrong. Check the latest email.') }
          d.otps = d.otps.filter(x => x !== o);
          return demoLogin(d, email, o.name, 'email');
        });
      },
      /* Demo: the app shows a clearly labelled “simulated Google” chooser and passes the account here */
      async google(acct) { await wait(300); if (!acct || !acct.email) throw new Error('Pick an account'); return db.tx(d => demoLogin(d, acct.email, acct.name, 'google')) },
      async signOut() { localStorage.removeItem(SK) }
    },
    profile: {
      async get() { const u = need(); return db.load().profiles.find(p => p.id === u.id) || null },
      async update(f) { const u = need(); const ok = ['name', 'phone', 'notify_email', 'notify_whatsapp']; return db.tx(d => { const p = d.profiles.find(x => x.id === u.id); ok.forEach(k => { if (k in f) p[k] = f[k] }); const us = d.users.find(x => x.id === u.id); if (f.name) { us.name = f.name; const s = sessionUser(); s.name = f.name; localStorage.setItem(SK, JSON.stringify(s)) } return p }) },
      async claimBonus() { const u = need(); return db.tx(d => { const p = d.profiles.find(x => x.id === u.id); if (p.bonus_claimed) return false; p.bonus_claimed = true; p.trial_ends_at = new Date(new Date(p.trial_ends_at).getTime() + 3 * DAY).toISOString(); return true }) }
    },
    pages: {
      async mine() { const u = need(); return db.load().pages.find(p => p.owner === u.id) || null },
      async slugFree(slug) {
        if (!/^[a-z0-9-]{3,30}$/.test(slug) || RESERVED.includes(slug)) return false;
        const u = sessionUser(); const p = db.load().pages.find(x => x.slug === slug); return !p || (u && p.owner === u.id);
      },
      async save(data, opt = {}) {
        const u = need(); await wait(500);
        return db.tx(d => {
          const clash = d.pages.find(x => x.slug === data.biz.slug && x.owner !== u.id);
          if (clash || RESERVED.includes(data.biz.slug)) throw new Error('That link is taken. Try another one.');
          let p = d.pages.find(x => x.owner === u.id), first = false;
          if (!p) { p = { id: rid('p_'), owner: u.id, created_at: now(), published: false }; d.pages.push(p) }
          if (opt.publish && !p.published) first = true;
          Object.assign(p, { slug: data.biz.slug, data, og_image: opt.og || p.og_image || '', published: opt.publish ? true : p.published, updated_at: now() });
          if (first) demoNotify(d, u.id, T.published(data.biz.name, pageURL(data.biz.slug)));
          return p;
        });
      },
      async get(slug) {
        const d = db.load(), p = d.pages.find(x => x.slug === slug && x.published); if (!p) return null;
        return { ...p, ...pageStatus(d, p.owner), reviews: d.reviews.filter(r => r.page_id === p.id && r.approved).slice(0, 3) };
      },
      async setPublished(v) { const u = need(); return db.tx(d => { const p = d.pages.find(x => x.owner === u.id); if (p) p.published = v; return p }) }
    },
    events: {
      async track(pageId, type, button = '') { if (!pageId) return; db.tx(d => { d.page_events.push({ id: rid('e_'), page_id: pageId, type, button, created_at: now() }); if (d.page_events.length > 3000) d.page_events = d.page_events.slice(-3000) }) },
      async stats(pageId, days = 7) { return statsFrom(db.load().page_events.filter(e => e.page_id === pageId), days) }
    },
    reviews: {
      async list(pageId) { return db.load().reviews.filter(r => r.page_id === pageId) },
      async add(slug, r) { return db.tx(d => { const p = d.pages.find(x => x.slug === slug); if (!p) throw new Error('Page not found'); const row = { id: rid('r_'), page_id: p.id, stars: Math.max(1, Math.min(5, +r.stars || 5)), text: String(r.text).slice(0, 300), name: String(r.name || 'A customer').slice(0, 40), approved: false, created_at: now() }; d.reviews.unshift(row); demoNotify(d, p.owner, { title: 'New review waiting', body: `${row.name} gave you ${row.stars}★. Approve it to show it on your wall.`, icon: 'star' }, ['inapp']); return row }) },
      async setApproved(id, v) { return db.tx(d => { const r = d.reviews.find(x => x.id === id); if (r) r.approved = v; return r }) },
      async setHidden(id, v) { return db.tx(d => { const r = d.reviews.find(x => x.id === id); if (r) { r.hidden = v; if (v) r.approved = false } return r }) },
      async remove(id) { return db.tx(d => { d.reviews = d.reviews.filter(x => x.id !== id); return true }) }
    },
    billing: {
      async get() { const u = need(); const d = db.load(); return { subscription: activeSub(d, u.id), payments: d.payments.filter(p => p.user_id === u.id) } },
      /* Demo checkout: the app shows its own clearly-labelled test payment screen, then calls this */
      async checkout({ tier, cycle, currency = 'INR', method = 'upi' }) {
        const u = need(); await wait(900);
        return db.tx(d => {
          const amount = PRICES[currency][tier][cycle];
          d.subscriptions.filter(s => s.user_id === u.id && s.status === 'active').forEach(s => { s.status = 'cancelled'; s.ended_at = now() });
          const end = new Date(Date.now() + (cycle === 'yearly' ? 365 : 30) * DAY).toISOString();
          const s = { id: rid('sub_'), user_id: u.id, tier, cycle, currency, amount, status: 'active', provider_sub_id: 'demo_' + rid(), current_end: end, cancel_at_period_end: false, created_at: now() };
          d.subscriptions.push(s);
          const inv = 'WFB-' + new Date().getFullYear() + '-' + String(d.payments.length + 1).padStart(5, '0');
          const pay = { id: rid('pay_'), user_id: u.id, subscription_id: s.id, amount, currency, status: 'captured', method, provider_payment_id: 'demo_pay_' + rid(), invoice_no: inv, description: `${tier === 'premium' ? 'Premium' : 'Basic'} plan · ${cycle}`, created_at: now() };
          d.payments.unshift(pay);
          demoNotify(d, u.id, T.paid(money(amount, currency), tier === 'premium' ? 'Premium' : 'Basic', cycle, inv), ['inapp', 'email', 'whatsapp']);
          return { ok: true, subscription: s, payment: pay };
        });
      },
      async cancel() { const u = need(); return db.tx(d => { const s = activeSub(d, u.id); if (!s) return null; s.cancel_at_period_end = true; demoNotify(d, u.id, T.cancelled(new Date(s.current_end).toLocaleDateString('en-IN'))); return s }) },
      /* demo-only: end the plan right now (Demo controls → “Cancel plan”) */
      async endNow() { const u = need(); db.tx(d => { d.subscriptions.filter(s => s.user_id === u.id && s.status === 'active').forEach(s => { s.status = 'cancelled'; s.ended_at = now() }) }) }
    },
    notify: {
      async list() { const u = sessionUser(); if (!u) return []; return db.load().notifications.filter(n => n.user_id === u.id).slice(0, 40) },
      async markRead() { const u = need(); db.tx(d => d.notifications.forEach(n => { if (n.user_id === u.id) n.read = true })) },
      /* demo-only: the app calls this for trial reminders (the Worker cron does it in LIVE) */
      async push(msg, channels) { const u = sessionUser(); if (!u) return; db.tx(d => demoNotify(d, u.id, msg, channels)) },
      async outbox() { return db.load().outbox }
    },
    addons: {
      async request(r) { const u = sessionUser(); return db.tx(d => { const row = { id: rid('a_'), user_id: u ? u.id : null, items: r.items, name: r.name, business: r.business, city: r.city || '', notes: r.notes || '', status: 'new', created_at: now() }; d.addon_requests.unshift(row); if (u) demoNotify(d, u.id, T.addon(r.items.join(', ')), ['inapp']); demoMail(d, 'WallForBizz admin (+' + (C.WHATSAPP_NUMBER || '') + ')', 'whatsapp', { title: 'New add-on request', body: `${r.name} · ${r.business}: ${r.items.join(', ')}` }); return row }) }
    },
    account: {
      async exportData() { const u = need(); const d = db.load(); const mine = t => d[t].filter(r => r.user_id === u.id || r.owner === u.id || r.id === u.id); const pg = d.pages.find(p => p.owner === u.id); return { exported_at: now(), user: d.users.find(x => x.id === u.id), profile: d.profiles.find(x => x.id === u.id), pages: mine('pages'), subscriptions: mine('subscriptions'), payments: mine('payments'), notifications: mine('notifications'), addon_requests: mine('addon_requests'), reviews: pg ? d.reviews.filter(r => r.page_id === pg.id) : [] } },
      async deleteAccount() { const u = need(); await wait(500); db.tx(d => { const pg = d.pages.find(p => p.owner === u.id); ['users', 'profiles'].forEach(t => d[t] = d[t].filter(r => r.id !== u.id)); ['subscriptions', 'payments', 'notifications', 'addon_requests'].forEach(t => d[t] = d[t].filter(r => r.user_id !== u.id)); if (pg) { d.reviews = d.reviews.filter(r => r.page_id !== pg.id); d.page_events = d.page_events.filter(r => r.page_id !== pg.id) } d.pages = d.pages.filter(p => p.owner !== u.id) }); localStorage.removeItem(SK) }
    },
    admin: {
      async isAdmin() { const u = sessionUser(); if (!u) return false; const p = db.load().profiles.find(x => x.id === u.id); return !!p && p.role === 'admin' },
      async all() { const d = db.load(); return adminView(d) },
      async setPlan(userId, tier, cycle) { db.tx(d => { d.subscriptions.filter(s => s.user_id === userId && s.status === 'active').forEach(s => s.status = 'cancelled'); if (tier) d.subscriptions.push({ id: rid('sub_'), user_id: userId, tier, cycle, currency: 'INR', amount: 0, status: 'active', provider_sub_id: 'manual', current_end: new Date(Date.now() + (cycle === 'yearly' ? 365 : 30) * DAY).toISOString(), created_at: now(), manual: true }) }) },
      async setPublished(pageId, v) { db.tx(d => { const p = d.pages.find(x => x.id === pageId); if (p) p.published = v }) },
      async setAddonStatus(id, st) { db.tx(d => { const a = d.addon_requests.find(x => x.id === id); if (a) a.status = st }) },
      async resetDemo() { localStorage.removeItem(DBK); localStorage.removeItem(SK) }
    }
  };

  function activeSub(d, uid) { return d.subscriptions.filter(s => s.user_id === uid && s.status === 'active' && new Date(s.current_end) > new Date()).sort((a, b) => b.created_at.localeCompare(a.created_at))[0] || null }
  function pageStatus(d, uid) {
    const s = activeSub(d, uid); if (s) return { status: 'active', tier: s.tier, cycle: s.cycle };
    const p = d.profiles.find(x => x.id === uid); if (!p) return { status: 'paused' };
    const t = new Date(p.trial_ends_at).getTime(), n = Date.now();
    return { status: n < t ? 'trial' : n < t + (C.GRACE_DAYS || 3) * DAY ? 'grace' : 'paused', tier: null, cycle: null };
  }
  function statsFrom(ev, days) {
    const out = { days: [], views: 0, taps: {} }, today = new Date(); today.setHours(0, 0, 0, 0);
    for (let i = days - 1; i >= 0; i--) out.days.push({ d: new Date(today.getTime() - i * DAY).toISOString().slice(0, 10), v: 0 });
    const from = today.getTime() - (days - 1) * DAY;
    ev.forEach(e => { const t = new Date(e.created_at).getTime(); if (t < from) return; if (e.type === 'view') { out.views++; const k = new Date(t).toISOString().slice(0, 10); const row = out.days.find(x => x.d === k); if (row) row.v++ } else if (e.type === 'tap') out.taps[e.button] = (out.taps[e.button] || 0) + 1 });
    return out;
  }
  function adminView(d) {
    const subs = d.subscriptions.filter(s => s.status === 'active' && new Date(s.current_end) > new Date());
    const mrr = subs.reduce((a, s) => a + (s.cycle === 'yearly' ? s.amount / 12 : s.amount), 0);
    return {
      users: d.profiles.map(p => ({ ...p, page: d.pages.find(x => x.owner === p.id) || null, sub: activeSub(d, p.id), state: pageStatus(d, p.id).status })),
      pages: d.pages.map(p => ({ id: p.id, slug: p.slug, name: p.data && p.data.biz && p.data.biz.name, published: p.published, owner: (d.profiles.find(x => x.id === p.owner) || {}).email, views: d.page_events.filter(e => e.page_id === p.id && e.type === 'view').length, updated_at: p.updated_at })),
      payments: d.payments.map(p => ({ ...p, email: (d.profiles.find(x => x.id === p.user_id) || {}).email })),
      addons: d.addon_requests, outbox: d.outbox,
      totals: { users: d.profiles.length, published: d.pages.filter(p => p.published).length, active: subs.length, mrr: Math.round(mrr), revenue: d.payments.filter(p => p.status === 'captured').reduce((a, p) => a + p.amount, 0), trials: d.profiles.filter(p => pageStatus(d, p.id).status === 'trial').length }
    };
  }

  /* ------------------------------------------------------------------
     LIVE implementation (Supabase + Razorpay + Cloudflare Worker)
     ------------------------------------------------------------------ */
  let sb = null;
  const loadScript = src => new Promise((res, rej) => { if ([...document.scripts].some(s => s.src === src)) return res(); const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = () => rej(new Error('Could not load ' + src)); document.head.appendChild(s) });
  const must = (r) => { if (r.error) throw new Error(r.error.message || 'Something went wrong'); return r.data };
  async function uid() { const { data } = await sb.auth.getSession(); const s = data.session; if (!s) throw new Error('Please log in again.'); return s.user.id }
  async function token() { const { data } = await sb.auth.getSession(); return data.session ? data.session.access_token : '' }
  async function api(path, body) {
    if (!C.API_BASE) throw new Error('API_BASE is empty in assets/js/config.js — deploy the Worker and paste its URL.');
    const r = await fetch(C.API_BASE.replace(/\/$/, '') + path, { method: 'POST', headers: { 'content-type': 'application/json', authorization: 'Bearer ' + await token() }, body: JSON.stringify(body || {}) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(j.error || ('Server error ' + r.status));
    return j;
  }
  const toUser = s => s && s.user ? { id: s.user.id, email: s.user.email, name: (s.user.user_metadata && (s.user.user_metadata.full_name || s.user.user_metadata.name)) || '', provider: (s.user.app_metadata && s.user.app_metadata.provider) || 'email' } : null;
  const pub = path => C.SUPABASE_URL.replace(/\/$/, '') + '/storage/v1/object/public/media/' + path;
  async function upload(path, src, type) {
    let blob;
    if (src instanceof Blob) blob = src;
    else if (/^data:/.test(src)) blob = await (await fetch(src)).blob();
    else if (/^blob:/.test(src)) blob = await (await fetch(src)).blob();
    else return src; // already a URL
    must(await sb.storage.from('media').upload(path, blob, { upsert: true, contentType: type || blob.type, cacheControl: '3600' }));
    return pub(path) + '?v=' + Date.now();
  }

  const Live = {
    mode: 'live',
    async init() {
      await loadScript('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2');
      sb = window.supabase.createClient(C.SUPABASE_URL, C.SUPABASE_ANON_KEY, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, flowType: 'pkce' } });
    },
    auth: {
      async session() { const { data } = await sb.auth.getSession(); return toUser(data.session) },
      async sendOtp(email, name) { must(await sb.auth.signInWithOtp({ email, options: { shouldCreateUser: true, data: { full_name: name } } })); return {} },
      async verifyOtp(email, code) { const d = must(await sb.auth.verifyOtp({ email, token: code, type: 'email' })); return { user: toUser(d.session), isNew: false } },
      async google() { must(await sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: ROOT + 'signup?auth=google', queryParams: { prompt: 'select_account' } } })); return new Promise(() => { }) /* page redirects */ },
      async signOut() { await sb.auth.signOut() }
    },
    profile: {
      async get() { return must(await sb.from('profiles').select('*').eq('id', await uid()).maybeSingle()) },
      async update(f) { const ok = {}; ['name', 'phone', 'notify_email', 'notify_whatsapp'].forEach(k => { if (k in f) ok[k] = f[k] }); return must(await sb.from('profiles').update(ok).eq('id', await uid()).select().single()) },
      async claimBonus() { return must(await sb.rpc('claim_setup_bonus')) }
    },
    pages: {
      async mine() { return must(await sb.from('pages').select('*').eq('owner', await uid()).maybeSingle()) },
      async slugFree(slug) { if (!/^[a-z0-9-]{3,30}$/.test(slug) || RESERVED.includes(slug)) return false; return must(await sb.rpc('slug_available', { p_slug: slug })) },
      async save(data, opt = {}) {
        const id = await uid(), d = JSON.parse(JSON.stringify(data)), v = opt.video;
        if (d.logo) d.logo = await upload(`${id}/logo.png`, d.logo);
        if (d.look && d.look.bg) d.look.bg = await upload(`${id}/cover.jpg`, d.look.bg);
        if (d.prem && d.prem.photo) d.prem.photo = await upload(`${id}/bg.jpg`, d.prem.photo);
        if (d.prem && d.prem.video) d.prem.video = v ? await upload(`${id}/bg-video.mp4`, v, v.type) : (/^blob:/.test(d.prem.video) ? await upload(`${id}/bg-video.mp4`, d.prem.video, 'video/mp4') : d.prem.video);
        const og = opt.og ? await upload(`${id}/og.jpg`, opt.og, 'image/jpeg') : undefined;
        const row = { owner: id, slug: d.biz.slug, data: d, updated_at: now() };
        if (og) row.og_image = og;
        if (opt.publish) row.published = true;
        const r = await sb.from('pages').upsert(row, { onConflict: 'owner' }).select().single();
        if (r.error && /duplicate|unique/i.test(r.error.message)) throw new Error('That link is taken. Try another one.');
        const page = must(r);
        if (opt.publish && opt.first) api('/api/notify-published', {}).catch(() => { });
        return page;
      },
      async get(slug) {
        return must(await sb.rpc('get_public_page', { p_slug: slug })) || null;
      },
      async setPublished(v) { return must(await sb.from('pages').update({ published: v }).eq('owner', await uid()).select().single()) }
    },
    events: {
      async track(pageId, type, button = '') { if (!pageId) return; try { await sb.from('page_events').insert({ page_id: pageId, type, button: button || null }) } catch (e) { } },
      async stats(pageId, days = 7) { return must(await sb.rpc('page_stats', { p_page: pageId, p_days: days })) }
    },
    reviews: {
      async list(pageId) { return must(await sb.from('reviews').select('*').eq('page_id', pageId).order('created_at', { ascending: false })) },
      async add(slug, r) { return must(await sb.rpc('add_review', { p_slug: slug, p_stars: +r.stars || 5, p_text: String(r.text).slice(0, 300), p_name: String(r.name || 'A customer').slice(0, 40) })) },
      async setApproved(id, v) { return must(await sb.from('reviews').update({ approved: v }).eq('id', id).select().single()) },
      async setHidden(id, v) { return must(await sb.from('reviews').update(v ? { hidden: true, approved: false } : { hidden: false }).eq('id', id).select().single()) },
      async remove(id) { const r = await sb.from('reviews').delete().eq('id', id); if (r.error) throw r.error; return true }
    },
    billing: {
      async get() {
        const id = await uid();
        const s = must(await sb.from('subscriptions').select('*').eq('user_id', id).in('status', ['active', 'authenticated', 'pending']).gt('current_end', now()).order('created_at', { ascending: false }).limit(1));
        const p = must(await sb.from('payments').select('*').eq('user_id', id).order('created_at', { ascending: false }).limit(50));
        return { subscription: s[0] || null, payments: p };
      },
      /* Opens Razorpay Checkout for a subscription created by the Worker */
      async checkout({ tier, cycle, currency = 'INR', prefill = {} }) {
        const j = await api('/api/subscribe', { tier, cycle, currency });
        await loadScript('https://checkout.razorpay.com/v1/checkout.js');
        return new Promise((res, rej) => {
          const rz = new window.Razorpay({
            key: j.key_id || C.RAZORPAY_KEY_ID, subscription_id: j.subscription_id, name: 'WallForBizz',
            description: `${tier === 'premium' ? 'Premium' : 'Basic'} · ${cycle}`, image: ROOT + 'assets/img/mark.svg',
            prefill: { name: prefill.name || '', email: prefill.email || '', contact: prefill.phone || '' },
            notes: { tier, cycle }, theme: { color: '#e23d4b' },
            handler: async r => { try { await api('/api/verify', r); res({ ok: true }) } catch (e) { rej(e) } },
            modal: { ondismiss: () => rej(new Error('Payment cancelled')) }
          });
          rz.on('payment.failed', e => rej(new Error((e.error && e.error.description) || 'Payment failed')));
          rz.open();
        });
      },
      async cancel() { return api('/api/cancel', {}) },
      async endNow() { throw new Error('Use the Razorpay dashboard in live mode') }
    },
    notify: {
      async list() { try { return must(await sb.from('notifications').select('*').eq('user_id', await uid()).order('created_at', { ascending: false }).limit(40)) } catch (e) { return [] } },
      async markRead() { await sb.from('notifications').update({ read: true }).eq('user_id', await uid()).eq('read', false) },
      async push() { /* LIVE: reminders are sent by the Worker cron, not the browser */ },
      async outbox() { return [] }
    },
    addons: {
      async request(r) {
        let me = null; try { me = await uid() } catch (e) { }
        const row = { id: crypto.randomUUID(), user_id: me, items: r.items, name: r.name, business: r.business, city: r.city || '', notes: r.notes || '' };
        must(await sb.from('addon_requests').insert(row)); // no select: visitors without an account can't read rows back
        api('/api/addon-request', { id: row.id }).catch(() => { });
        return row;
      }
    },
    account: {
      async exportData() {
        const id = await uid(), q = t => sb.from(t).select('*');
        const [profile, pages, subscriptions, payments, notifications, addon_requests] = await Promise.all([q('profiles').eq('id', id), q('pages').eq('owner', id), q('subscriptions').eq('user_id', id), q('payments').eq('user_id', id), q('notifications').eq('user_id', id), q('addon_requests').eq('user_id', id)]);
        const pg = (pages.data || [])[0]; const reviews = pg ? await q('reviews').eq('page_id', pg.id) : { data: [] };
        return { exported_at: now(), profile: profile.data, pages: pages.data, subscriptions: subscriptions.data, payments: payments.data, notifications: notifications.data, addon_requests: addon_requests.data, reviews: reviews.data };
      },
      async deleteAccount() { await api('/api/delete-account', {}); await sb.auth.signOut() }
    },
    admin: {
      async isAdmin() { try { const p = must(await sb.from('profiles').select('role').eq('id', await uid()).single()); return p.role === 'admin' } catch (e) { return false } },
      async all() { return must(await sb.rpc('admin_overview')) },
      async setPlan(userId, tier, cycle) { return must(await sb.rpc('admin_set_plan', { p_user: userId, p_tier: tier || null, p_cycle: cycle || 'monthly' })) },
      async setPublished(pageId, v) { return must(await sb.from('pages').update({ published: v }).eq('id', pageId)) },
      async setAddonStatus(id, st) { return must(await sb.from('addon_requests').update({ status: st }).eq('id', id)) },
      async resetDemo() { }
    }
  };

  function pageURL(slug) {
    if (C.PAGE_BASE) return C.PAGE_BASE.replace(/\/?$/, '/') + slug;
    return ROOT + 'view?s=' + encodeURIComponent(slug);
  }
  /* Display form for links/QR (no https://) */
  function prettyURL(slug) {
    if (C.PAGE_BASE) return C.PAGE_BASE.replace(/^https?:\/\//, '').replace(/\/?$/, '/') + slug;
    return (C.SITE_URL || 'wallforbizz.com').replace(/^https?:\/\//, '').replace(/\/$/, '') + '/' + slug;
  }

  const impl = LIVE ? Live : Demo;
  const ready = impl.init().catch(e => { console.error('[WallForBizz] backend init failed:', e); });
  window.WFB = Object.assign(impl, { ready, config: C, live: LIVE, pageURL, prettyURL, prices: PRICES, money, templates: T, reserved: RESERVED });
})();
