'use strict';

const form = document.getElementById('contact-form');
const WA_NUMBER = '916369252024';
const WA_HELLO = "Hi WallForBizz! I'd like a digital card for my business.";
const email = document.querySelector('a[href^="mailto:"]');

for (const link of document.querySelectorAll('[data-wa]')) {
  link.href = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(WA_HELLO);
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
}
const shareDialog = document.getElementById('share-dialog');
const shareLink = document.getElementById('share-link');
const shareHint = document.getElementById('share-hint');
const shareActions = document.getElementById('share-actions');
const shareStatus = document.getElementById('share-status');
const deviceShare = document.getElementById('device-share');
const qrCanvas = document.getElementById('qr');

for (const link of document.querySelectorAll('[data-service]')) {
  link.addEventListener('click', () => {
    form.elements.service.value = link.dataset.service;
    setTimeout(() => form.elements.name.focus({ preventScroll: true }), 600);
  });
}

for (const field of [form.elements.name, form.elements.business]) {
  field.addEventListener('input', () => field.setCustomValidity(''));
}

form.addEventListener('submit', event => {
  event.preventDefault();
  const values = new FormData(form);
  const name = values.get('name').trim();
  const business = values.get('business').trim();
  const service = values.get('service');
  const details = values.get('details').trim();

  if (!name || !business) {
    const field = name ? form.elements.business : form.elements.name;
    field.setCustomValidity(name ? 'Enter your business name.' : 'Enter your name.');
    field.reportValidity();
    return;
  }

  const message = [
    'Hi WallForBizz!',
    '',
    'Name: ' + name,
    'Business: ' + business,
    'Enquiry: ' + service
  ];
  if (details) message.push('', 'Details: ' + details);

  if (event.submitter?.value === 'email') {
    const subject = 'WallForBizz enquiry: ' + business;
    location.href = email.href + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(message.join('\r\n'));
    return;
  }
  window.open('https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(message.join('\n')), '_blank', 'noopener');
});

function drawShareQr(url) {
  try {
    const qr = window.createWallForBizzQr(url);
    const quietZone = 4;
    const scale = 6;
    const count = qr.getModuleCount();
    qrCanvas.width = qrCanvas.height = (count + quietZone * 2) * scale;
    const context = qrCanvas.getContext('2d');
    context.fillStyle = '#fff';
    context.fillRect(0, 0, qrCanvas.width, qrCanvas.height);
    context.fillStyle = '#180a22';
    for (let row = 0; row < count; row += 1) {
      for (let column = 0; column < count; column += 1) {
        if (qr.isDark(row, column)) {
          context.fillRect((column + quietZone) * scale, (row + quietZone) * scale, scale, scale);
        }
      }
    }
    qrCanvas.hidden = false;
  } catch {
    qrCanvas.hidden = true;
    shareHint.textContent = 'Copy the website link below to share it.';
  }
}

document.getElementById('share').addEventListener('click', () => {
  shareStatus.textContent = '';
  const url = new URL(location.href);
  url.hash = '';
  url.search = '';
  const isHosted = url.protocol === 'https:' || url.protocol === 'http:';
  shareActions.hidden = !isHosted;
  deviceShare.hidden = typeof navigator.share !== 'function';
  if (isHosted) {
    shareHint.textContent = 'Scan with your phone camera or copy the website link.';
    shareLink.value = url.href;
    drawShareQr(url.href);
  } else {
    qrCanvas.hidden = true;
    shareHint.textContent = 'Open the website from its hosted link to share it or show its QR code.';
  }
  shareDialog.showModal();
});

document.getElementById('copy-link').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(shareLink.value);
    shareStatus.textContent = 'Link copied.';
  } catch {
    shareLink.focus();
    shareLink.select();
    shareStatus.textContent = 'Copy the selected link to share it.';
  }
});

deviceShare.addEventListener('click', async () => {
  try {
    await navigator.share({ title: 'WallForBizz', url: shareLink.value });
  } catch (error) {
    if (error.name !== 'AbortError') shareStatus.textContent = 'Use Copy link to share this page.';
  }
});

// ---------- Motion ----------
const motionOk = matchMedia('(prefers-reduced-motion: no-preference)').matches;
const header = document.querySelector('.header');
const progress = document.querySelector('.progress');
let ticking = false;
function onScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  progress.style.setProperty('--p', max > 0 ? (scrollY / max).toFixed(4) : 0);
  header.classList.toggle('scrolled', scrollY > 10);
  ticking = false;
}
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
onScroll();

if ('IntersectionObserver' in window) {
  if (motionOk) {
    const reveal = [...document.querySelectorAll('[data-reveal], [data-stagger]')];
    document.querySelectorAll('[data-stagger]').forEach(list => [...list.children].forEach((c, n) => c.style.setProperty('--i', n)));
    const io = new IntersectionObserver(entries => {
      for (const e of entries) if (e.isIntersecting) { e.target.classList.remove('pre'); io.unobserve(e.target); }
    }, { rootMargin: '0px 0px -10% 0px' });
    reveal.forEach(el => {
      const r = el.getBoundingClientRect();
      if (r.top > innerHeight * 0.9) { el.classList.add('pre'); io.observe(el); }
    });
  }
  const videoObserver = new IntersectionObserver(entries => {
    for (const e of entries) {
      const v = e.target;
      if (e.isIntersecting && motionOk) { v.preload = 'auto'; v.play().catch(() => {}); }
      else if (!e.isIntersecting) v.pause();
    }
  }, { threshold: 0.35 });
  document.querySelectorAll('.client video').forEach(v => videoObserver.observe(v));
}

// Hero parallax that follows the pointer
const parallax = document.getElementById('parallax');
if (parallax && motionOk && matchMedia('(pointer: fine)').matches) {
  const layers = [...parallax.querySelectorAll('[data-depth]')];
  const art = parallax.parentElement;
  art.addEventListener('pointermove', e => {
    const r = art.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    layers.forEach(l => { const d = +l.dataset.depth; l.style.translate = `${(-x * d).toFixed(1)}px ${(-y * d).toFixed(1)}px`; });
  });
  art.addEventListener('pointerleave', () => layers.forEach(l => { l.style.translate = '0 0'; }));
}

// Spotlight on the client card
const client = document.querySelector('.client');
if (client && motionOk) {
  client.addEventListener('pointermove', e => {
    const r = client.getBoundingClientRect();
    client.style.setProperty('--sx', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%');
    client.style.setProperty('--sy', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%');
  });
}

// Live demo of The Cupid card
const demoDialog = document.getElementById('demo-dialog');
const demoFrame = document.getElementById('demo-frame');
const DEMO_URL = 'cupid/index.html';
document.querySelectorAll('.demo-open').forEach(btn => btn.addEventListener('click', () => {
  if (innerWidth < 560 || typeof demoDialog.showModal !== 'function') { location.href = DEMO_URL; return; }
  if (!demoFrame.getAttribute('src')) demoFrame.src = DEMO_URL;
  else demoFrame.contentWindow?.location.reload();
  demoDialog.showModal();
}));
demoDialog.addEventListener('click', e => { if (e.target === demoDialog) demoDialog.close(); });
