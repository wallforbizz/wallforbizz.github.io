# WallForBizz — full web app

Website → sign up (Google or email OTP) → build page → publish → dashboard → payments → notifications → admin.
Plain HTML/CSS/JS front end, Supabase database, Cloudflare Worker back end. No build step.

## Two modes, same code

| | Demo mode (now) | Live mode |
|---|---|---|
| When | `assets/js/config.js` has no Supabase keys | keys pasted in `config.js` |
| Login | Email OTP shown on screen; Google is a labelled simulation | Supabase Auth: real Google + email OTP |
| Database | `localStorage` in this browser (`wfb-db`) | Supabase Postgres with Row Level Security |
| Images | stored in the browser | Supabase Storage bucket `media` |
| Payments | labelled test checkout, no money taken | Razorpay Subscriptions (UPI AutoPay, cards) via the Worker |
| Emails / WhatsApp | written to the **Demo inbox** | Brevo/Resend + WhatsApp Cloud API from the Worker |
| Trial reminders | Demo controls → time travel | Worker daily cron |
| Share link | long `view.html#p=…` link (opens on any phone) | `wallforbizz.com/<slug>` with the shop’s own thumbnail |

Step-by-step go-live guide with every key: **[SETUP.md](SETUP.md)**.

## Run it
```powershell
cd wallforbizz-app
python -m http.server 8765
```
Open http://localhost:8765. Demo button (bottom right): Demo inbox, Admin panel, time travel, reset.

## What’s inside

```
index.html, pricing.html, addons.html, contact.html      marketing site
privacy.html, terms.html, refund.html                     policies (Razorpay needs them)
signup.html      login + sign-up (Google, email OTP)       ?mode=login for returning users
welcome.html → builder.html → published.html → dashboard.html
view.html        public page: ?s=<slug>, #review opens the review form; the Worker serves it at /<slug>
admin.html       users, pages, payments, MRR, add-on requests, messages (admins only in live)
cupid/           The Cupid's showcase page
assets/js/config.js    ← PASTE public keys here (never secrets)
assets/js/backend.js   one API for the app: demo implementation + live (Supabase/Razorpay/Worker)
assets/js/app.js       the app (screens, builder, dashboard, account, viewer)
assets/js/admin.js     admin panel
assets/css/app.css     styles (dark + light)
backend/supabase/schema.sql   tables, RLS, functions, storage policies — run once in Supabase
backend/worker/src/index.js   Cloudflare Worker: page previews, payments, webhook, emails, WhatsApp, cron
backend/worker/wrangler.toml  Worker settings — PASTE non-secret values; secrets via `wrangler secret put`
```

## Features
- **Auth**: Google, email OTP (6 digits), login/sign-up switch, session guard on app pages, log out
- **Builder**: 6 steps, slug availability check against the database, image upload, Premium options
- **Publish**: saves to database, uploads media, makes a 1200×630 link-preview image of the shop
- **Public page**: real visit + tap tracking, customer reviews (owner approves), paused page when unpaid
- **Dashboard**: real stats, reviews, notifications bell, plan, add-ons, account
- **Payments**: 7-day trial (no card), +3 days for finishing setup, monthly/yearly, Basic/Premium,
  Razorpay checkout, server-side signature check, webhook with duplicate protection, cancel at period end,
  receipts (GST tax invoice once GSTIN is set in config)
- **Notifications**: in-app, email, WhatsApp templates; trial day-2 / last-day / paused reminders; admin alerts (n8n / WhatsApp / email)
- **Account**: profile, WhatsApp opt-in, payments + receipts, download my data, delete account (DPDP)
- **Admin**: totals, users (change plan), pages (publish/unpublish), payments, add-on requests (status)
- **Security**: RLS on every table, column-level grants (users can’t change plan/trial/role), service key only in the Worker,
  page data sanitised before rendering, HTML-escaped previews, signed webhooks

## Change things
- Prices: `PRICE` in `assets/js/app.js`, `PRICES` in `backend.js` and the Worker, and the Razorpay plans
- Trial length: `TRIAL_DAYS` in `config.js` and `app_settings` table (`trial_days`)
- Add-ons list: `ADDONS` in `app.js`; WhatsApp number: `WHATSAPP_NUMBER` in `config.js`
- Email/WhatsApp wording: `T` in `backend.js` (demo) and `T` in `backend/worker/src/index.js` (live)
