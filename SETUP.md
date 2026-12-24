# WallForBizz — go-live setup

The app works **right now in demo mode**: sign-up, OTP, Google, the database, payments,
notifications and admin all run inside the browser. Follow these steps to switch each part
to the real service. Do them in order; test after each one.

---

## Where every key goes

| Key | Get it from | Paste into |
|---|---|---|
| Supabase **Project URL** | Supabase → Project Settings → API | `assets/js/config.js` → `SUPABASE_URL` and `wrangler.toml` → `SUPABASE_URL` |
| Supabase **anon public** key | same page | `config.js` → `SUPABASE_ANON_KEY` and `wrangler.toml` → `SUPABASE_ANON_KEY` |
| Supabase **service_role** key ⚠️ secret | same page | `npx wrangler secret put SUPABASE_SERVICE_ROLE_KEY` (never in config.js) |
| Google **Client ID + Secret** | Google Cloud → APIs & Services → Credentials | Supabase → Authentication → Providers → Google |
| Razorpay **Key ID** | Razorpay → Settings → API Keys | `config.js` → `RAZORPAY_KEY_ID` and `wrangler.toml` → `RAZORPAY_KEY_ID` |
| Razorpay **Key Secret** ⚠️ | same page (shown once) | `npx wrangler secret put RAZORPAY_KEY_SECRET` |
| Razorpay **Plan IDs** (4) | Razorpay → Subscriptions → Plans | `wrangler.toml` → `RZP_PLAN_…` |
| Razorpay **Webhook secret** ⚠️ | you choose it when adding the webhook | `npx wrangler secret put RAZORPAY_WEBHOOK_SECRET` |
| Brevo **API key** ⚠️ | Brevo → SMTP & API → API keys | `npx wrangler secret put BREVO_API_KEY` |
| Brevo **SMTP login + key** | Brevo → SMTP & API → SMTP | Supabase → Authentication → SMTP Settings (sends the OTP emails) |
| WhatsApp **Phone number ID** | Meta → WhatsApp → API Setup | `wrangler.toml` → `WHATSAPP_PHONE_ID` |
| WhatsApp **permanent token** ⚠️ | Meta Business → System users → Generate token | `npx wrangler secret put WHATSAPP_TOKEN` |
| n8n **webhook URL** (optional) | your n8n → Webhook node | `npx wrangler secret put ADMIN_ALERT_WEBHOOK` |
| Worker URL | after `wrangler deploy` | `config.js` → `API_BASE` (e.g. `https://api.wallforbizz.com`) |
| Turnstile site key (optional) | Cloudflare → Turnstile | `config.js` → `TURNSTILE_SITE_KEY` + Supabase → Auth → Bot protection |

⚠️ = secret. Never commit it, never put it in `assets/`.

---

## 0. Try it locally (demo mode)

```powershell
cd wallforbizz-app
python -m http.server 8765
```
Open http://localhost:8765 → Start free → the OTP is shown on screen (demo).
**Demo button** (bottom right) → Demo inbox (emails/WhatsApp that would be sent), Admin panel, time travel.
The first account you create in demo mode is the admin.

## 1. Domain + hosting

1. Buy the domain, add it to **Cloudflare** (free), change nameservers.
2. Cloudflare → **Workers & Pages → Create → Pages → Connect to Git** → pick the repo.
   Build command: *(none)* · Output directory: `/`. You get `https://wallforbizz.pages.dev`.
   **Do not** add the custom domain to Pages — the Worker serves the domain (step 5).
3. Put `https://wallforbizz.pages.dev` in `wrangler.toml` → `ORIGIN_URL`.

## 2. Supabase (database + login + file storage)

1. supabase.com → New project → Region **Mumbai (ap-south-1)** → strong DB password.
2. **SQL Editor → New query** → paste all of `backend/supabase/schema.sql` → **Run**.
3. Authentication → **URL Configuration**
   - Site URL: `https://wallforbizz.com`
   - Redirect URLs: `https://wallforbizz.com/signup.html`, `http://localhost:8765/signup.html`
4. Authentication → **Providers → Email**: enable, *Confirm email* ON, **Email OTP length 6**, expiry 600 s.
5. Authentication → **Email Templates → Magic Link**: make the body show the code: `Your WallForBizz code is {{ .Token }}`.
6. Authentication → **SMTP Settings**: enable custom SMTP with Brevo (host `smtp-relay.brevo.com`, port 587, your Brevo SMTP login/key, sender `hello@wallforbizz.com`). The built-in mailer only sends a few emails per hour.
7. Copy URL + anon key → `config.js`; service_role → Worker secret.
8. Log in once on the live site, then make yourself admin (SQL Editor):
   ```sql
   update public.profiles set role = 'admin' where email = 'wallforbizz@gmail.com';
   ```

## 3. Google sign-in

1. console.cloud.google.com → new project “WallForBizz”.
2. **OAuth consent screen**: External · app name, logo, support email · App domain = your domain ·
   Privacy `https://wallforbizz.com/privacy.html` · Terms `https://wallforbizz.com/terms.html` ·
   Authorised domains: `wallforbizz.com`, `supabase.co` · Scopes: email, profile, openid → **Publish app**.
3. **Credentials → Create OAuth client ID → Web application**
   - Authorised JavaScript origins: `https://wallforbizz.com`
   - Authorised redirect URI: `https://<your-project>.supabase.co/auth/v1/callback`
4. Paste Client ID + Secret in Supabase → Authentication → Providers → **Google** → Enable.
5. Optional: submit for **brand verification** so Google shows your logo (a few days).

## 4. Razorpay subscriptions

1. Sign up, finish KYC (PAN, bank, business proof, live website with policies).
2. Stay in **Test Mode** first. Settings → API Keys → generate → Key ID + Secret.
3. **Subscriptions → Plans → Create** (4 plans):
   | Plan | Billing | Amount |
   |---|---|---|
   | Basic monthly | every 1 month | ₹99 |
   | Basic yearly | every 12 months | ₹999 |
   | Premium monthly | every 1 month | ₹199 |
   | Premium yearly | every 12 months | ₹1,999 |
   Copy each `plan_…` id into `wrangler.toml`.
4. **Settings → Webhooks → Add**
   - URL: `https://api.wallforbizz.com/api/razorpay/webhook`
   - Secret: make a long random string → `npx wrangler secret put RAZORPAY_WEBHOOK_SECRET`
   - Events: `subscription.authenticated, subscription.activated, subscription.charged, subscription.pending, subscription.halted, subscription.cancelled, subscription.completed, subscription.paused, subscription.resumed, payment.failed`
5. Test card / UPI from Razorpay docs → pay in the app → plan turns active, receipt appears, email sent.
6. Going live: repeat 2–4 in **Live Mode** (new keys, new plan ids, new webhook).

## 5. Cloudflare Worker (payments, webhooks, emails, WhatsApp, link previews)

```powershell
cd backend/worker
npm install
npx wrangler login
# edit wrangler.toml: fill the PASTE values, uncomment routes
npx wrangler secret put SUPABASE_SERVICE_ROLE_KEY
npx wrangler secret put RAZORPAY_KEY_SECRET
npx wrangler secret put RAZORPAY_WEBHOOK_SECRET
npx wrangler secret put BREVO_API_KEY
npx wrangler secret put WHATSAPP_TOKEN
npx wrangler deploy
```
- In Cloudflare DNS add `api` → proxied (any target, e.g. `AAAA 100::`) and the apex `@` → proxied, so the routes match.
- Check https://api.wallforbizz.com/api/health — every item should be `true`.
- Then in `config.js`: `API_BASE = 'https://api.wallforbizz.com'`, `PAGE_BASE = 'https://wallforbizz.com/'`.
- Logs: `npx wrangler tail`.

## 6. Email (Brevo)

1. Brevo → Senders & Domains → add `wallforbizz.com` → add the **DKIM + SPF** DNS records in Cloudflare → verify.
2. Add DMARC TXT `_dmarc` → `v=DMARC1; p=none; rua=mailto:wallforbizz@gmail.com`.
3. API key → Worker secret. SMTP key → Supabase SMTP (step 2.6).
(Resend works too: set `EMAIL_PROVIDER = "resend"` and `RESEND_API_KEY`.)

## 7. WhatsApp alerts (optional at launch)

1. business.facebook.com → verify business → WhatsApp Manager → add a **new number** (not used in the WhatsApp app).
2. Create these **Utility** templates (language English). Each has two variables:
   | Name | Body |
   |---|---|
   | `payment_received` | Hi {{1}}, we received your WallForBizz payment of {{2}}. Your page stays live. |
   | `payment_failed` | Hi {{1}}, your WallForBizz payment didn’t go through ({{2}}). We’ll retry; update your UPI or card in your dashboard. |
   | `trial_reminder` | Hi {{1}}, {{2}}. Open your WallForBizz dashboard to keep your page live. |
   | `page_published` | Hi {{1}}, your WallForBizz page is live: {{2}} |
   | `admin_alert` | {{1}}: {{2}} |
3. Phone number ID → `wrangler.toml`; permanent token (System user) → secret.
4. Users turn WhatsApp alerts on in **Account** (opt-in, with their number).

## 8. Admin alerts to you (n8n)

Create an n8n workflow: **Webhook** (POST) → WhatsApp / Mattermost / Telegram node.
Body sent: `{ "source": "wallforbizz", "text": "…", "at": "…" }`.
Put the webhook URL in `npx wrangler secret put ADMIN_ALERT_WEBHOOK`.

## 9. Final switch + test list

- [ ] `config.js` filled, `FORCE_DEMO: false` → the Demo button disappears, sign-up sends real emails
- [ ] Google sign-in works and returns to the builder
- [ ] Email OTP arrives (check spam) and logs in
- [ ] Publish → `wallforbizz.com/<slug>` opens; WhatsApp shows the shop thumbnail
- [ ] Tap buttons on the public page → Stats show visits and taps
- [ ] Review link → review arrives as “waiting” → approve → shows on page
- [ ] Test payment → plan active, receipt in Account, email + WhatsApp received
- [ ] Cancel → “ends on …” shown; Razorpay shows cancel at cycle end
- [ ] Add-on request → row in Admin → Add-on requests + alert to you
- [ ] Account → Download my data / Delete account
- [ ] Admin panel shows users, pages, payments, MRR
- [ ] Cron: next morning `npx wrangler tail` shows reminders sent

## Costs at launch
Cloudflare Pages + Workers free (100k Worker requests/day — every page view and file passes through the Worker),
Supabase free (upgrade to Pro $25/mo for daily backups once you have paying users), Brevo free 300 emails/day,
Razorpay ≈ 2% + GST per payment, WhatsApp utility messages ≈ ₹0.115 each.
