/* WallForBizz · Admin panel (admin.html)
   DEMO: reads the browser database; anyone can open it.
   LIVE: Supabase RLS + admin_* functions only answer for profiles.role = 'admin'. */
(function () {
  const U = () => window.WFBUI, $ = s => document.querySelector(s);
  let D = null, TAB = 'users';
  const money = n => '₹' + Math.round(n || 0).toLocaleString('en-IN');

  async function boot() {
    await WFB.ready;
    while (!window.WFBUI) await new Promise(r => setTimeout(r, 30));
    const { esc } = U(), el = $('#adm');
    const me = await WFB.auth.session();
    if (!me) { el.innerHTML = `<div class="box empty"><h3>Log in first</h3><p>Admin needs a logged-in account.</p><a class="btn" href="signup.html?mode=login">Log in</a></div>`; return }
    const ok = WFB.live ? await WFB.admin.isAdmin() : true;
    if (!ok) { el.innerHTML = `<div class="box empty"><h3>Not allowed</h3><p>${esc(me.email)} is not an admin. In Supabase run:<br><code>update profiles set role='admin' where email='${esc(me.email)}';</code></p></div>`; return }
    await load();
  }
  async function load() { try { D = await WFB.admin.all(); render() } catch (e) { $('#adm').innerHTML = `<div class="box"><b>Couldn’t load admin data</b><p class="note">${U().esc(e.message)}</p></div>` } }

  function render() {
    const { esc, fmtD, fmtDT } = U(), t = D.totals || {};
    const tiles = [['Users', t.users], ['Pages live', t.published], ['On trial', t.trials], ['Paying', t.active], ['MRR', money(t.mrr)], ['Revenue', money(t.revenue)]];
    const tabs = [['users', 'Users'], ['pages', 'Pages'], ['payments', 'Payments'], ['addons', 'Add-on requests']].concat(WFB.live ? [] : [['outbox', 'Messages sent']]);
    let body = '';
    if (TAB === 'users') body = table(['User', 'Joined', 'Status', 'Plan', 'Page', 'Set plan'], (D.users || []).map(u => [
      `<b>${esc(u.name || '—')}</b><br><small>${esc(u.email)}${u.role === 'admin' ? ' · admin' : ''}</small>`, fmtD(u.created_at), esc(u.state || ''),
      u.sub ? `${esc(u.sub.tier)} · ${esc(u.sub.cycle)}<br><small>until ${fmtD(u.sub.current_end)}</small>` : '—',
      u.page ? `<a href="${esc(WFB.pageURL(u.page.slug))}" target="_blank" rel="noopener">${esc(u.page.slug)}</a>` : '—',
      `<select data-plan="${esc(u.id)}"><option value="">Change…</option><option value="basic:monthly">Basic monthly</option><option value="premium:monthly">Premium monthly</option><option value="premium:yearly">Premium yearly</option><option value="none">Remove plan</option></select>`]));
    if (TAB === 'pages') body = table(['Page', 'Owner', 'Views', 'Updated', 'Live'], (D.pages || []).map(p => [
      `<b>${esc(p.name || p.slug)}</b><br><a href="${esc(WFB.pageURL(p.slug))}" target="_blank" rel="noopener">${esc(p.slug)}</a>`, esc(p.owner || ''), p.views || 0, fmtD(p.updated_at),
      `<button class="btn sm ${p.published ? 'ghost' : ''}" data-pub="${esc(p.id)}:${p.published ? 0 : 1}">${p.published ? 'Unpublish' : 'Publish'}</button>`]));
    if (TAB === 'payments') body = table(['Date', 'User', 'Item', 'Amount', 'Status', 'Receipt / ID'], (D.payments || []).map(p => [
      fmtDT(p.created_at), esc(p.email || ''), esc(p.description || ''), '₹' + Number(p.amount).toLocaleString('en-IN'), esc(p.status), `<small>${esc(p.invoice_no || '')}<br>${esc(p.provider_payment_id || '')}</small>`]));
    if (TAB === 'addons') body = table(['Date', 'From', 'Wants', 'Notes', 'Status'], (D.addons || []).map(a => [
      fmtDT(a.created_at), `<b>${esc(a.name)}</b><br><small>${esc(a.business)}${a.city ? ' · ' + esc(a.city) : ''}</small>`, `<span class="wrap">${esc((a.items || []).join(', '))}</span>`, `<span class="wrap">${esc(a.notes || '')}</span>`,
      `<select data-ao="${esc(a.id)}">${['new', 'quoted', 'won', 'done', 'lost'].map(s => `<option ${a.status === s ? 'selected' : ''}>${s}</option>`).join('')}</select>`]));
    if (TAB === 'outbox') body = table(['When', 'Channel', 'To', 'Message'], (D.outbox || []).map(m => [fmtDT(m.created_at), m.channel, esc(m.to), `<b>${esc(m.subject)}</b><br><span class="wrap">${esc(m.body)}</span>`]));
    $('#adm').innerHTML = `<div class="admbar"><h1 style="margin:0">Admin</h1><div class="acts" style="margin:0"><span class="tag ${WFB.live ? 'live' : 'pend'}">${WFB.live ? 'Live data' : 'Demo data · this browser'}</span><button class="btn sm soft" data-r="1">Refresh</button><a class="btn sm ghost" href="dashboard.html">Dashboard</a></div></div>
    <div class="tiles" style="margin-top:16px">${tiles.map(([k, v]) => `<div class="tile"><small>${k}</small><b>${v ?? 0}</b></div>`).join('')}</div>
    <div class="tabsx">${tabs.map(([id, n]) => `<button class="${TAB === id ? 'on' : ''}" data-tab="${id}">${n}</button>`).join('')}</div>${body}`;
  }
  function table(h, rows) {
    if (!rows.length) return `<div class="box empty"><p>Nothing here yet.</p></div>`;
    return `<div class="tblw"><table class="tbl"><thead><tr>${h.map(x => `<th>${x}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td${/class="wrap"/.test(String(c)) ? ' class="wrap"' : ''}>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  }
  document.addEventListener('click', async e => {
    const t = e.target.closest('[data-tab],[data-pub],[data-r]'); if (!t || !document.getElementById('adm')) return;
    if (t.dataset.tab) { TAB = t.dataset.tab; render() }
    if (t.dataset.r) load();
    if (t.dataset.pub) { const [id, v] = t.dataset.pub.split(':'); try { await WFB.admin.setPublished(id, v === '1'); U().toast('Saved', v === '1' ? 'Page published' : 'Page unpublished', 'check'); load() } catch (er) { U().toast('Failed', er.message, 'x') } }
  });
  document.addEventListener('change', async e => {
    const t = e.target; if (!document.getElementById('adm')) return;
    try {
      if (t.dataset.plan && t.value) { const [tier, cycle] = t.value === 'none' ? ['', ''] : t.value.split(':'); await WFB.admin.setPlan(t.dataset.plan, tier, cycle); U().toast('Plan updated', tier ? `${tier} · ${cycle}` : 'Plan removed', 'crown'); load() }
      if (t.dataset.ao) { await WFB.admin.setAddonStatus(t.dataset.ao, t.value); U().toast('Status saved', t.value, 'check') }
    } catch (er) { U().toast('Failed', er.message, 'x') }
  });
  boot();
})();
