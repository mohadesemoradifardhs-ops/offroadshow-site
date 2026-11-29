// منوی موبایل: باز/بسته شدن و بستن بعد از کلیک روی لینک
document.addEventListener('DOMContentLoaded', () => {
  const btn = document.querySelector('.menu-btn');
  const list = document.getElementById('menu');
  if (!btn || !list) return;
  btn.addEventListener('click', () => {
    const open = list.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
  });
  list.addEventListener('click', e => {
    if (e.target.closest('a')) { list.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); }
  });
});

// دکمه شناور تماس: وقتی فوتر دیده می‌شود پنهان شود تا روی اطلاعات تماس نیفتد
document.addEventListener('DOMContentLoaded', () => {
  const fab = document.querySelector('.fab');
  const foot = document.getElementById('contact');
  if (!fab || !foot || !('IntersectionObserver' in window)) return;
  new IntersectionObserver(([e]) => fab.classList.toggle('hide', e.isIntersecting), { threshold: 0.05 }).observe(foot);
});

// پنجره‌ی «تماس با ما» (مثل سایت اصلی)؛ بدون جاوااسکریپت، لینک به فوتر می‌رود
document.addEventListener('DOMContentLoaded', () => {
  const panel = document.getElementById('contact-panel');
  if (!panel) return;
  let opener = null;
  const open = (e) => { opener = e; panel.hidden = false; document.body.style.overflow = 'hidden'; panel.querySelector('.cp-close').focus(); };
  const close = () => { panel.hidden = true; document.body.style.overflow = ''; if (opener && opener.focus) opener.focus(); };
  document.querySelectorAll('[data-contact]').forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    const m = document.getElementById('menu'); if (m) m.classList.remove('open');
    open(a);
  }));
  panel.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', close));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden) close(); });
});
