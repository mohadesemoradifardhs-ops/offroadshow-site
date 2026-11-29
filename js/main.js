// منوی موبایل
document.addEventListener('DOMContentLoaded', () => {
  const btn = document.querySelector('.menu-btn');
  const list = document.querySelector('.nav ul');
  if (btn && list) btn.addEventListener('click', () => list.classList.toggle('open'));
});
