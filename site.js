const button = document.querySelector('.menu-toggle');
const nav = document.getElementById('site-nav');
function setMenu(open) {
  nav.classList.toggle('open', open);
  button.setAttribute('aria-expanded', String(open));
  button.querySelector('span').textContent = open ? '閉じる' : 'メニュー';
}
button.addEventListener('click', () => setMenu(button.getAttribute('aria-expanded') !== 'true'));
nav.addEventListener('click', event => { if (event.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') { setMenu(false); button.focus(); }
});
window.matchMedia('(max-width: 800px)').addEventListener('change', event => { if (!event.matches) setMenu(false); });
let opened = [];
window.addEventListener('beforeprint', () => { opened = [...document.querySelectorAll('details:not([open])')]; opened.forEach(details => details.open = true); });
window.addEventListener('afterprint', () => { opened.forEach(details => details.open = false); });
