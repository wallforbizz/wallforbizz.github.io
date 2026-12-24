/* =====================================================================
   WallForBizz · Cloudflare Worker
   ---------------------------------------------------------------------
   1. Public pages     GET  wallforbizz.com/{slug}  → page HTML with the
                       shop's own title, description and og:image, so
                       WhatsApp / Instagram show a proper thumbnail.
   2. Payments         POST /api/subscribe · /api/verify · /api/cancel
   3. Razorpay webhook POST /api/razorpay/webhook
   4. Account          POST /api/delete-account · /api/notify-published
   5. Add-ons          POST /api/addon-request  (alerts you)
   6. Daily cron       trial reminders (email + WhatsApp + in-app)
   7. Health           GET  /api/health  (shows which keys are set)

   All secrets come from `wrangler secret put …` — none are in this file.
   No npm packages needed.
   ===================================================================== */

const RESERVED = new Set(['admin', 'api', 'app', 'assets', 'login', 'signup', 'logout', 'help', 'support', 'pricing', 'www', 'demo', 'mail',
  'dashboard', 'builder', 'welcome', 'published', 'view', 'addons', 'contact', 'privacy', 'terms', 'refund', 'go', 'review',
  'cupid', 'blog', 'about', 'billing', 'account', 'static', 'cdn', 'auth', 'webhook', 'status', 'index', '404']);
const PRICES = { INR: { basic: { monthly: 99, yearly: 999 }, premium: { monthly: 199, yearly: 1999 } } };
const enc = s => new TextEncoder().encode(s);
const inr = n => '₹' + Number(n).toLocaleString('en-IN');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* Same wording as the browser demo (assets/js/backend.js → T) */
const T = {
  published: (name, link) => ({ kind: 'published', title: 'Your page is live', body: `${name} is now online: ${link}. Add it to your Instagram bio and WhatsApp status.`, icon: 'check' }),
  d2: v => ({ kind: 'trial', title: '2 days left in your trial', body: `Your page got ${v} visits so far. Keep it live from ₹99/month.`, icon: 'clock' }),
  d0: () => ({ kind: 'trial', title: 'Your free trial ends today', body: 'Pick Basic or Premium to keep your page live. Your page stays up for 3 more days.', icon: 'clock' }),
  paused: () => ({ kind: 'trial', title: 'Your page is paused', body: 'Customers now see a “resting” page. Choose a plan and everything comes back instantly.', icon: 'lock' }),
  paid: (amt, tier, cycle, inv) => ({ kind: 'payment', title: `Payment received · ${amt}`, body: `Thanks! You’re on ${tier} (${cycle}). Receipt ${inv} is in your account.`, icon: 'crown' }),
  failed: () => ({ kind: 'payment', title: 'Payment didn’t go through', body: 'We’ll retry automatically. Update your UPI or card in Account → Plan to avoid a pause.', icon: 'bell' }),
  cancelled: end => ({ kind: 'payment', title: 'Subscription cancelled', body: `Your page stays on your current plan until ${end}.`, icon: 'bell' }),
  addon: items => ({ kind: 'addon', title: 'Add-on request sent', body: `We got your request for: ${items}. We’ll reply on WhatsApp with a price.`, icon: 'gift' })
};

export default {
  async fetch(req, env, ctx) {
    const url = new URL(req.url);
    try {
      if (url.pathname.startsWith('/api/')) {
        if (req.method === 'OPTIONS') return cors(env, req, new Response(null, { status: 204 }));
        const res = await routeApi(req, env, ctx, url);
        return cors(env, req, res);
      }
      return await routeSite(req, env, ctx, url);
    } catch (e) {
      if (!e.public) console.error(e && e.stack || e);
      const body = JSON.stringify({ error: e.public ? e.message : 'Something went wrong. Please try again.' });
      return cors(env, req, new Response(body, { status: e.status || 500, headers: { 'content-type': 'application/json' } }));
    }
  },
  async scheduled(event, env, ctx) { ctx.waitUntil(runReminders(env)) }
};

/* ------------------------------------------------------------------ */
/* API                                                                 */
/* ------------------------------------------------------------------ */
async function routeApi(req, env, ctx, url) {
  const p = url.pathname;
  if (p === '/api/health' && req.method === 'GET') return json(health(env));
  if (req.method !== 'POST') throw httpErr(405, 'Method not allowed');
  if (p === '/api/razorpay/webhook') return razorpayWebhook(req, env, ctx);
  if (p === '/api/addon-request') return addonRequest(req, env, ctx);

  const user = await authUser(req, env);
  const body = await req.json().catch(() => ({}));
  if (p === '/api/subscribe') return subscribe(env, user, body);
  if (p === '/api/verify') return verify(env, ctx, user, body);
  if (p === '/api/cancel') return cancel(env, ctx, user);
  if (p === '/api/delete-account') return deleteAccount(env, user);
  if (p === '/api/notify-published') return notifyPublished(env, ctx, user);
  throw httpErr(404, 'Not found');
}

function health(env) {
  const has = k => !!env[k];
  return {
    ok: true, time: new Date().toISOString(),
    supabase: has('SUPABASE_URL') && has('SUPABASE_SERVICE_ROLE_KEY'),
    razorpay: has('RAZORPAY_KEY_ID') && has('RAZORPAY_KEY_SECRET'),
    razorpay_webhook: has('RAZORPAY_WEBHOOK_SECRET'),
    plans: ['RZP_PLAN_BASIC_MONTHLY', 'RZP_PLAN_BASIC_YEARLY', 'RZP_PLAN_PREMIUM_MONTHLY', 'RZP_PLAN_PREMIUM_YEARLY'].filter(k => !has(k)).length === 0,
    email: (env.EMAIL_PROVIDER === 'brevo' && has('BREVO_API_KEY')) || (env.EMAIL_PROVIDER === 'resend' && has('RESEND_API_KEY')),
    whatsapp: has('WHATSAPP_TOKEN') && has('WHATSAPP_PHONE_ID'),
    admin_alerts: has('ADMIN_ALERT_WEBHOOK') || has('ADMIN_WHATSAPP') || has('ADMIN_EMAIL'),
    origin: env.ORIGIN_URL || null
  };
}

/* ---- payments ---- */
async function subscribe(env, user, { tier, cycle, currency = 'INR' }) {
  if (!['basic', 'premium'].includes(tier) || !['monthly', 'yearly'].includes(cycle)) throw httpErr(400, 'Pick a plan');
  if (currency !== 'INR') throw httpErr(400, 'Only INR is enabled');
  const plan = env[`RZP_PLAN_${tier.toUpperCase()}_${cycle.toUpperCase()}`];
  if (!plan) throw httpErr(500, `Razorpay plan id missing: RZP_PLAN_${tier.toUpperCase()}_${cycle.toUpperCase()}`);
  const sub = await rzp(env, 'POST', '/subscriptions', {
    plan_id: plan, total_count: cycle === 'yearly' ? 10 : 120, quantity: 1, customer_notify: 1,
    notes: { user_id: user.id, tier, cycle, email: user.email }
  });
  await db(env, 'subscriptions', {
    method: 'POST', prefer: 'resolution=merge-duplicates', query: 'on_conflict=provider_sub_id',
    body: { user_id: user.id, tier, cycle, currency, amount: PRICES.INR[tier][cycle], status: 'created', provider_sub_id: sub.id }
  });
  return json({ subscription_id: sub.id, key_id: env.RAZORPAY_KEY_ID });
}

async function verify(env, ctx, user, b) {
  const { razorpay_payment_id: pid, razorpay_subscription_id: sid, razorpay_signature: sig } = b || {};
  if (!pid || !sid || !sig) throw httpErr(400, 'Missing payment details');
  const ok = safeEqual(await hmacHex(env.RAZORPAY_KEY_SECRET, `${pid}|${sid}`), sig);
  if (!ok) throw httpErr(400, 'Payment signature did not match');
  const rows = await db(env, `subscriptions?provider_sub_id=eq.${encodeURIComponent(sid)}&user_id=eq.${user.id}&select=*`);
  if (!rows.length) throw httpErr(404, 'Subscription not found');
  const sub = await rzp(env, 'GET', `/subscriptions/${sid}`);
  const pay = await rzp(env, 'GET', `/payments/${pid}`);
  await activate(env, ctx, rows[0], sub, pay);
  return json({ ok: true });
}

/* Mark a subscription active, record the payment once, end other plans, notify */
async function activate(env, ctx, row, sub, pay) {
  const start = sub.current_start ? new Date(sub.current_start * 1000).toISOString() : new Date().toISOString();
  const end = sub.current_end ? new Date(sub.current_end * 1000).toISOString()
    : new Date(Date.now() + (row.cycle === 'yearly' ? 365 : 30) * 864e5).toISOString();
  await db(env, `subscriptions?id=eq.${row.id}`, { method: 'PATCH', body: { status: 'active', current_start: start, current_end: end, updated_at: new Date().toISOString() } });

  // End any other active subscription of this user (plan change)
  const others = await db(env, `subscriptions?user_id=eq.${row.user_id}&status=eq.active&id=neq.${row.id}&select=id,provider_sub_id,manual`);
  for (const o of others) {
    if (o.provider_sub_id && !o.manual && o.provider_sub_id.startsWith('sub_')) { try { await rzp(env, 'POST', `/subscriptions/${o.provider_sub_id}/cancel`, { cancel_at_cycle_end: 0 }) } catch (e) { console.warn('cancel old', e.message) } }
    await db(env, `subscriptions?id=eq.${o.id}`, { method: 'PATCH', body: { status: 'cancelled', updated_at: new Date().toISOString() } });
  }

  if (pay && pay.id && (pay.status === 'captured' || pay.status === 'authorized')) {
    const prof = (await db(env, `profiles?id=eq.${row.user_id}&select=email,name`))[0] || {};
    const ins = await db(env, 'payments', {
      method: 'POST', prefer: 'resolution=ignore-duplicates,return=representation', query: 'on_conflict=provider_payment_id',
      body: { user_id: row.user_id, email: prof.email, subscription_id: row.id, amount: pay.amount / 100, currency: pay.currency || 'INR', status: pay.status, method: pay.method, provider_payment_id: pay.id, description: `${row.tier === 'premium' ? 'Premium' : 'Basic'} plan · ${row.cycle}` }
    });
    if (ins && ins.length) ctx.waitUntil(notify(env, row.user_id, T.paid(inr(pay.amount / 100), row.tier === 'premium' ? 'Premium' : 'Basic', row.cycle, ins[0].invoice_no), { whatsappTemplate: env.WA_TPL_PAYMENT, params: [prof.name || 'there', inr(pay.amount / 100)] }));
  }
}

async function cancel(env, ctx, user) {
  const rows = await db(env, `subscriptions?user_id=eq.${user.id}&status=eq.active&order=created_at.desc&limit=1&select=*`);
  const s = rows[0]; if (!s) throw httpErr(404, 'No active subscription');
  if (s.provider_sub_id && s.provider_sub_id.startsWith('sub_')) await rzp(env, 'POST', `/subscriptions/${s.provider_sub_id}/cancel`, { cancel_at_cycle_end: 1 });
  await db(env, `subscriptions?id=eq.${s.id}`, { method: 'PATCH', body: { cancel_at_period_end: true, updated_at: new Date().toISOString() } });
  ctx.waitUntil(notify(env, user.id, T.cancelled(new Date(s.current_end).toLocaleDateString('en-IN'))));
  return json({ ok: true });
}

/* ---- Razorpay webhook (Dashboard → Webhooks → URL: https://api.<domain>/api/razorpay/webhook) ---- */
async function razorpayWebhook(req, env, ctx) {
  const raw = await req.text();
  const sig = req.headers.get('x-razorpay-signature') || '';
  if (!env.RAZORPAY_WEBHOOK_SECRET || !safeEqual(await hmacHex(env.RAZORPAY_WEBHOOK_SECRET, raw), sig)) return json({ error: 'bad signature' }, 400);
  const evt = JSON.parse(raw);
  const eventId = req.headers.get('x-razorpay-event-id') || `${evt.event}:${evt.created_at}:${(evt.payload?.payment?.entity?.id || evt.payload?.subscription?.entity?.id || '')}`;
  const fresh = await db(env, 'webhook_events', { method: 'POST', prefer: 'resolution=ignore-duplicates,return=representation', query: 'on_conflict=id', body: { id: eventId, event: evt.event, payload: evt } });
  if (!fresh.length) return json({ ok: true, duplicate: true });

  const sub = evt.payload?.subscription?.entity, pay = evt.payload?.payment?.entity;
  const sid = sub?.id || pay?.subscription_id;
  let row = null;
  if (sid) row = (await db(env, `subscriptions?provider_sub_id=eq.${encodeURIComponent(sid)}&select=*`))[0] || null;
  if (!row && sub?.notes?.user_id && sub?.notes?.tier) {
    row = (await db(env, 'subscriptions', { method: 'POST', prefer: 'return=representation', body: { user_id: sub.notes.user_id, tier: sub.notes.tier, cycle: sub.notes.cycle || 'monthly', amount: 0, status: 'created', provider_sub_id: sub.id } }))[0];
  }
  const setStatus = st => row && db(env, `subscriptions?id=eq.${row.id}`, { method: 'PATCH', body: { status: st, updated_at: new Date().toISOString() } });

  switch (evt.event) {
    case 'subscription.authenticated': await setStatus('authenticated'); break;
    case 'subscription.activated':
    case 'subscription.charged':
    case 'subscription.resumed': if (row) await activate(env, ctx, row, sub || {}, pay); break;
    case 'subscription.pending': await setStatus('pending'); if (row) ctx.waitUntil(notify(env, row.user_id, T.failed(), { whatsappTemplate: env.WA_TPL_FAILED })); break;
    case 'subscription.halted': await setStatus('halted'); if (row) ctx.waitUntil(notify(env, row.user_id, T.failed(), { whatsappTemplate: env.WA_TPL_FAILED })); break;
    case 'subscription.paused': await setStatus('halted'); break;
    case 'subscription.cancelled': await setStatus('cancelled'); break;
    case 'subscription.completed': await setStatus('completed'); break;
    case 'payment.failed': if (row) ctx.waitUntil(notify(env, row.user_id, T.failed(), { whatsappTemplate: env.WA_TPL_FAILED })); break;
    default: break;
  }
  return json({ ok: true });
}

/* ---- account ---- */
async function deleteAccount(env, user) {
  // 1. stop billing
  const subs = await db(env, `subscriptions?user_id=eq.${user.id}&status=in.(active,authenticated,pending,created)&select=provider_sub_id`);
  for (const s of subs) if (s.provider_sub_id && s.provider_sub_id.startsWith('sub_')) { try { await rzp(env, 'POST', `/subscriptions/${s.provider_sub_id}/cancel`, { cancel_at_cycle_end: 0 }) } catch (e) { } }
  // 2. remove uploaded files
  try {
    const files = await sbFetch(env, '/storage/v1/object/list/media', { method: 'POST', body: { prefix: user.id, limit: 1000 } });
    if (Array.isArray(files) && files.length) await sbFetch(env, '/storage/v1/object/media', { method: 'DELETE', body: { prefixes: files.map(f => `${user.id}/${f.name}`) } });
  } catch (e) { console.warn('storage cleanup', e.message) }
  // 3. delete the auth user → profile, page, reviews, stats, notifications cascade. Payments stay (user_id → null) for tax records.
  await sbFetch(env, `/auth/v1/admin/users/${user.id}`, { method: 'DELETE' });
  return json({ ok: true });
}

async function notifyPublished(env, ctx, user) {
  const pg = (await db(env, `pages?owner=eq.${user.id}&select=slug,data,published`))[0];
  if (!pg || !pg.published) return json({ ok: false });
  const prof = (await db(env, `profiles?id=eq.${user.id}&select=name`))[0] || {};
  const link = pageLink(env, pg.slug);
  ctx.waitUntil(notify(env, user.id, T.published(pg.data?.biz?.name || pg.slug, link), { whatsappTemplate: env.WA_TPL_PUBLISHED, params: [prof.name || 'there', link] }));
  ctx.waitUntil(adminAlert(env, `🆕 Page published: ${pg.data?.biz?.name || pg.slug} — ${link} (${user.email})`));
  return json({ ok: true });
}

async function addonRequest(req, env, ctx) {
  const { id } = await req.json().catch(() => ({}));
  if (!id || !/^[0-9a-f-]{36}$/.test(id)) throw httpErr(400, 'Bad request');
  const a = (await db(env, `addon_requests?id=eq.${id}&select=*`))[0];
  if (!a) throw httpErr(404, 'Not found');
  if (Date.now() - new Date(a.created_at).getTime() > 10 * 60e3) return json({ ok: true }); // only alert fresh requests
  const items = (a.items || []).join(', ');
  ctx.waitUntil(adminAlert(env, `🧩 Add-on request\n${a.name} · ${a.business}${a.city ? ' · ' + a.city : ''}\nWants: ${items}${a.notes ? '\nNotes: ' + a.notes : ''}`));
  if (a.user_id) ctx.waitUntil(notify(env, a.user_id, T.addon(items), { channels: ['inapp'] }));
  return json({ ok: true });
}

/* ---- daily reminders (wrangler.toml → [triggers] crons) ---- */
async function runReminders(env) {
  const due = await db(env, 'rpc/due_reminders', { method: 'POST', body: {} });
  for (const u of due) {
    const msg = u.kind === 'd2' ? T.d2(u.views) : u.kind === 'd0' ? T.d0() : T.paused();
    try {
      await notify(env, u.user_id, msg, { whatsappTemplate: env.WA_TPL_TRIAL, params: [u.name || 'there', msg.title] });
      await db(env, `profiles?id=eq.${u.user_id}`, { method: 'PATCH', body: { last_reminder: u.kind } });
    } catch (e) { console.error('reminder', u.user_id, e.message) }
  }
  return due.length;
}

/* ------------------------------------------------------------------ */
/* Notifications: in-app + email + WhatsApp, each logged               */
/* ------------------------------------------------------------------ */
async function notify(env, userId, msg, opt = {}) {
  const channels = opt.channels || ['inapp', 'email', 'whatsapp'];
  const prof = (await db(env, `profiles?id=eq.${userId}&select=email,name,phone,notify_email,notify_whatsapp`))[0];
  if (!prof) return;
  if (channels.includes('inapp')) await db(env, 'notifications', { method: 'POST', body: { user_id: userId, title: msg.title, body: msg.body, icon: msg.icon || 'bell', kind: msg.kind || null } });
  if (channels.includes('email') && prof.notify_email !== false && prof.email) {
    const r = await sendEmail(env, prof.email, prof.name, msg.title, emailHTML(env, prof.name, msg));
    await log(env, userId, 'email', prof.email, msg.kind, r);
  }
  if (channels.includes('whatsapp') && prof.notify_whatsapp && prof.phone && opt.whatsappTemplate) {
    const r = await sendWhatsApp(env, '91' + prof.phone, opt.whatsappTemplate, opt.params || [prof.name || 'there', msg.title]);
    await log(env, userId, 'whatsapp', prof.phone, opt.whatsappTemplate, r);
  }
}
const log = (env, user_id, channel, to_addr, template, r) => db(env, 'message_log', { method: 'POST', body: { user_id, channel, to_addr, template, status: r.ok ? 'sent' : r.skipped ? 'skipped' : 'failed', error: r.error || null } }).catch(() => { });

function emailHTML(env, name, msg) {
  const site = env.SITE_URL || 'https://wallforbizz.com';
  return `<!doctype html><html><body style="margin:0;background:#f6f3fb;font-family:Arial,Helvetica,sans-serif;color:#1d1b2e">
  <div style="max-width:520px;margin:0 auto;padding:28px 18px"><div style="font-weight:700;font-size:18px;margin-bottom:16px">WallForBizz</div>
  <div style="background:#fff;border-radius:16px;padding:24px"><h1 style="font-size:20px;margin:0 0 10px">${esc(msg.title)}</h1>
  <p style="font-size:15px;line-height:1.55;margin:0 0 18px">Hi ${esc(name || 'there')},<br>${esc(msg.body)}</p>
  <a href="${esc(site)}/dashboard.html" style="display:inline-block;background:#e23d4b;color:#fff;text-decoration:none;padding:12px 18px;border-radius:12px;font-weight:700">Open your dashboard</a></div>
  <p style="font-size:12px;color:#6a6580;margin-top:16px">You get this because you have a WallForBizz account. Change email settings in Account.</p></div></body></html>`;
}

async function sendEmail(env, to, name, subject, html) {
  try {
    if (env.EMAIL_PROVIDER === 'brevo' && env.BREVO_API_KEY) {
      const r = await fetch('https://api.brevo.com/v3/smtp/email', { method: 'POST', headers: { 'api-key': env.BREVO_API_KEY, 'content-type': 'application/json', accept: 'application/json' }, body: JSON.stringify({ sender: { name: env.EMAIL_FROM_NAME || 'WallForBizz', email: env.EMAIL_FROM }, to: [{ email: to, name: name || undefined }], subject, htmlContent: html }) });
      return r.ok ? { ok: true } : { ok: false, error: `brevo ${r.status}: ${(await r.text()).slice(0, 200)}` };
    }
    if (env.EMAIL_PROVIDER === 'resend' && env.RESEND_API_KEY) {
      const r = await fetch('https://api.resend.com/emails', { method: 'POST', headers: { authorization: `Bearer ${env.RESEND_API_KEY}`, 'content-type': 'application/json' }, body: JSON.stringify({ from: `${env.EMAIL_FROM_NAME || 'WallForBizz'} <${env.EMAIL_FROM}>`, to: [to], subject, html }) });
      return r.ok ? { ok: true } : { ok: false, error: `resend ${r.status}: ${(await r.text()).slice(0, 200)}` };
    }
    return { skipped: true, error: 'email provider not configured' };
  } catch (e) { return { ok: false, error: e.message } }
}

/* WhatsApp Cloud API — templates must be approved in Meta WhatsApp Manager first.
   Each template used here has 2 body variables: {{1}} = name, {{2}} = detail. */
async function sendWhatsApp(env, to, template, params) {
  if (!env.WHATSAPP_TOKEN || !env.WHATSAPP_PHONE_ID || !template) return { skipped: true, error: 'whatsapp not configured' };
  try {
    const r = await fetch(`https://graph.facebook.com/${env.WHATSAPP_API_VERSION || 'v21.0'}/${env.WHATSAPP_PHONE_ID}/messages`, {
      method: 'POST', headers: { authorization: `Bearer ${env.WHATSAPP_TOKEN}`, 'content-type': 'application/json' },
      body: JSON.stringify({ messaging_product: 'whatsapp', to, type: 'template', template: { name: template, language: { code: env.WA_TEMPLATE_LANG || 'en' }, components: [{ type: 'body', parameters: params.map(t => ({ type: 'text', text: String(t).slice(0, 900) })) }] } })
    });
    return r.ok ? { ok: true } : { ok: false, error: `wa ${r.status}: ${(await r.text()).slice(0, 200)}` };
  } catch (e) { return { ok: false, error: e.message } }
}

/* Alerts to you: n8n webhook and/or WhatsApp template and/or email */
async function adminAlert(env, text) {
  const jobs = [];
  if (env.ADMIN_ALERT_WEBHOOK) jobs.push(fetch(env.ADMIN_ALERT_WEBHOOK, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ source: 'wallforbizz', text, at: new Date().toISOString() }) }).catch(() => { }));
  if (env.ADMIN_WHATSAPP && env.WA_TPL_ADMIN) jobs.push(sendWhatsApp(env, env.ADMIN_WHATSAPP, env.WA_TPL_ADMIN, ['WallForBizz', text.replace(/\n/g, ' · ')]));
  if (env.ADMIN_EMAIL) jobs.push(sendEmail(env, env.ADMIN_EMAIL, 'Admin', text.split('\n')[0], `<pre style="font:14px/1.5 Arial">${esc(text)}</pre>`));
  await Promise.all(jobs);
}

/* ------------------------------------------------------------------ */
/* Site: public pages with real link previews; everything else → origin */
/* ------------------------------------------------------------------ */
async function routeSite(req, env, ctx, url) {
  const origin = (env.ORIGIN_URL || '').replace(/\/$/, '');
  if (!origin) return new Response('Set ORIGIN_URL in wrangler.toml', { status: 500 });
  const parts = url.pathname.split('/').filter(Boolean);
  const isSlug = (req.method === 'GET' || req.method === 'HEAD') && parts.length >= 1 && parts.length <= 2 && /^[a-z0-9-]{3,30}$/.test(parts[0]) && !RESERVED.has(parts[0]) && !parts[0].includes('.');
  if (!isSlug) return fetch(origin + url.pathname + url.search, req);

  const slug = parts[0];
  if (parts[1] === 'review') return Response.redirect(`${url.origin}/${slug}#review`, 302);
  if (parts[1]) return fetch(origin + url.pathname + url.search, req);

  const cache = caches.default, key = new Request(`${url.origin}/__page/${slug}`);
  const hit = await cache.match(key); if (hit) return hit;

  const page = await db(env, 'rpc/get_public_page', { method: 'POST', body: { p_slug: slug } });
  if (!page) {
    const nf = await fetch(origin + '/404.html');
    return new Response(nf.body, { status: 404, headers: { 'content-type': 'text/html; charset=utf-8' } });
  }
  const tpl = await (await fetch(origin + '/view.html', { cf: { cacheTtl: 300 } })).text();
  const d = page.data || {}, biz = d.biz || {};
  const title = `${biz.name || slug}${biz.tagline ? ' · ' + biz.tagline : ''}`;
  const area = String(d.loc?.address || '').split(',').map(s => s.trim()).filter(Boolean).slice(-2).join(', ');
  const desc = [biz.tagline, area, 'WhatsApp, call, directions and more in one tap.'].filter(Boolean).join(' · ');
  const img = page.og_image || `${env.SITE_URL || origin}/assets/og.jpg`;
  const link = pageLink(env, slug);
  const head = `<base href="/">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${esc(link)}">
<meta property="og:type" content="website"><meta property="og:site_name" content="${esc(biz.name || 'WallForBizz')}">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${esc(link)}"><meta property="og:image" content="${esc(img)}"><meta property="og:image:secure_url" content="${esc(img)}">
<meta property="og:image:type" content="image/jpeg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:image" content="${esc(img)}">
<script>window.__WFB_SLUG__=${safeJSON(slug)};window.__WFB_PAGE__=${safeJSON(page)};</script>`;
  const html = tpl
    .replace(/<title>[\s\S]*?<\/title>/i, '')
    .replace(/<meta[^>]+(property="og:|name="twitter:|name="description")[^>]*>\s*/gi, '')
    .replace(/<head>/i, '<head>\n' + head);
  const res = new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=60', 'x-robots-tag': page.status === 'paused' ? 'noindex' : 'all' } });
  ctx.waitUntil(cache.put(key, res.clone()));
  return res;
}
const pageLink = (env, slug) => (env.PAGE_BASE || ((env.SITE_URL || '').replace(/\/$/, '') + '/')) .replace(/\/?$/, '/') + slug;
const safeJSON = v => JSON.stringify(v).replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */
function httpErr(status, message) { const e = new Error(message); e.status = status; e.public = true; return e }
const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { 'content-type': 'application/json' } });

function cors(env, req, res) {
  const allowed = (env.ALLOWED_ORIGINS || env.SITE_URL || '').split(',').map(s => s.trim()).filter(Boolean);
  const o = req.headers.get('origin') || '';
  const h = new Headers(res.headers);
  if (o && (allowed.includes(o) || allowed.includes('*'))) { h.set('access-control-allow-origin', o); h.set('vary', 'origin') }
  h.set('access-control-allow-methods', 'GET,POST,OPTIONS');
  h.set('access-control-allow-headers', 'authorization,content-type');
  h.set('access-control-max-age', '86400');
  return new Response(res.body, { status: res.status, headers: h });
}

async function authUser(req, env) {
  const token = (req.headers.get('authorization') || '').replace(/^Bearer\s+/i, '');
  if (!token) throw httpErr(401, 'Please log in again.');
  const r = await fetch(`${env.SUPABASE_URL}/auth/v1/user`, { headers: { apikey: env.SUPABASE_ANON_KEY || env.SUPABASE_SERVICE_ROLE_KEY, authorization: `Bearer ${token}` } });
  if (!r.ok) throw httpErr(401, 'Please log in again.');
  const u = await r.json();
  return { id: u.id, email: u.email };
}

/* Supabase REST with the service_role key (bypasses RLS — server only!) */
async function sbFetch(env, path, { method = 'GET', body, prefer } = {}) {
  const r = await fetch(env.SUPABASE_URL.replace(/\/$/, '') + path, {
    method, headers: { apikey: env.SUPABASE_SERVICE_ROLE_KEY, authorization: `Bearer ${env.SUPABASE_SERVICE_ROLE_KEY}`, 'content-type': 'application/json', ...(prefer ? { prefer } : {}) },
    body: body === undefined ? undefined : JSON.stringify(body)
  });
  const text = await r.text();
  if (!r.ok) throw new Error(`supabase ${method} ${path} ${r.status}: ${text.slice(0, 300)}`);
  return text ? JSON.parse(text) : null;
}
function db(env, table, { method = 'GET', body, prefer, query } = {}) {
  const p = table.startsWith('rpc/') ? table : table;
  const sep = p.includes('?') ? '&' : '?';
  const pref = prefer ? (prefer.includes('return=') ? prefer : prefer + ',return=representation') : (method === 'GET' ? undefined : 'return=representation');
  return sbFetch(env, `/rest/v1/${p}${query ? sep + query : ''}`, { method, body, prefer: pref });
}

async function rzp(env, method, path, body) {
  const r = await fetch('https://api.razorpay.com/v1' + path, {
    method, headers: { authorization: 'Basic ' + btoa(`${env.RAZORPAY_KEY_ID}:${env.RAZORPAY_KEY_SECRET}`), 'content-type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body)
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw httpErr(502, 'Razorpay: ' + (j.error && j.error.description || r.status));
  return j;
}

async function hmacHex(secret, msg) {
  const k = await crypto.subtle.importKey('raw', enc(secret || ''), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const s = await crypto.subtle.sign('HMAC', k, enc(msg));
  return [...new Uint8Array(s)].map(b => b.toString(16).padStart(2, '0')).join('');
}
function safeEqual(a, b) { a = String(a); b = String(b); if (a.length !== b.length) return false; let x = 0; for (let i = 0; i < a.length; i++) x |= a.charCodeAt(i) ^ b.charCodeAt(i); return x === 0 }

export { hmacHex, safeEqual, safeJSON, routeSite, RESERVED };
