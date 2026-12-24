/* =====================================================================
   WallForBizz · CONFIG  —  paste your PUBLIC keys here.
   ---------------------------------------------------------------------
   While SUPABASE_URL or SUPABASE_ANON_KEY is empty, the whole app runs
   in DEMO MODE: login, OTP, database, payments and notifications are
   simulated in this browser (localStorage). Nothing leaves the device.

   Fill these in and the same app switches to LIVE MODE automatically.

   NEVER put secret keys in this file (it is public):
     ✗ Supabase service_role key   ✗ Razorpay key SECRET
     ✗ Razorpay webhook secret     ✗ Brevo/Resend/WhatsApp tokens
   Those go into the Cloudflare Worker as secrets (see SETUP.md).
   ===================================================================== */
window.WFB_CONFIG = {
  /* Your domain (no trailing slash). Used for share links and QR codes. */
  SITE_URL: 'https://wallforbizz.com',            // PASTE after buying the domain

  /* Public page links look like PAGE_BASE + slug, e.g. https://wallforbizz.com/cupid
     This needs the Cloudflare Worker routed on your domain.
     Leave empty to use  <site>/view.html?s=slug  instead (works on any static host). */
  PAGE_BASE: '',                                   // e.g. 'https://wallforbizz.com/'

  /* Cloudflare Worker (payments, webhooks, emails, WhatsApp, account delete). */
  API_BASE: '',                                    // e.g. 'https://api.wallforbizz.com'

  /* Supabase → Project Settings → API */
  SUPABASE_URL: '',                                // e.g. 'https://abcdxyz.supabase.co'
  SUPABASE_ANON_KEY: '',                           // the "anon public" key ONLY

  /* Razorpay → Settings → API Keys → Key ID (starts with rzp_test_ or rzp_live_) */
  RAZORPAY_KEY_ID: '',

  /* Cloudflare Turnstile site key (bot check on signup). Optional. */
  TURNSTILE_SITE_KEY: '',

  /* Login options */
  GOOGLE_LOGIN: true,
  EMAIL_OTP: true,
  OTP_LENGTH: 6,                                   // must match Supabase → Auth → Email OTP length

  /* Business settings */
  WHATSAPP_NUMBER: '916369252024',                 // add-on requests + support
  SUPPORT_EMAIL: 'wallforbizz@gmail.com',
  TRIAL_DAYS: 7,
  GRACE_DAYS: 3,
  ALLOW_USD: false,                                // show $ prices (needs Razorpay international)

  /* Legal name printed on invoices / receipts */
  LEGAL_NAME: 'WallForBizz (Taanyak Solutions)',
  LEGAL_ADDRESS: 'Coimbatore, Tamil Nadu, India',
  GSTIN: '',                                       // leave empty until GST registered

  /* Set true to force demo mode even after keys are filled (for testing). */
  FORCE_DEMO: false
};
