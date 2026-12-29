const toggle = document.querySelector('.toggle');
const nav = document.querySelector('nav');
const header = document.querySelector('header');
const back = document.querySelector('.back');
const links = [...nav.querySelectorAll('a')];
const sections = links.map(link => document.querySelector(link.hash));
const mobile = matchMedia('(max-width: 760px)');

document.documentElement.classList.add('enhanced');
document.querySelector('#year').textContent = new Date().getFullYear();

function setOpen(open) {
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? '关闭菜单' : '打开菜单');
  document.body.classList.toggle('open', open);
}

toggle.addEventListener('click', () => setOpen(!document.body.classList.contains('open')));
document.addEventListener('click', event => {
  if (event.target.closest('a, .backdrop')) setOpen(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && document.body.classList.contains('open')) {
    setOpen(false);
    toggle.focus();
  }
});
document.addEventListener('focusin', event => {
  if (!header.contains(event.target)) setOpen(false);
});
mobile.addEventListener('change', () => setOpen(false));

function updatePosition() {
  const atEnd = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
  const cutoff = header.offsetHeight + innerHeight * .2;
  let current = sections.findLastIndex(section => section.getBoundingClientRect().top <= cutoff);
  // The final sections can share a viewport on tall screens.
  if (atEnd) current = location.hash === '#about' ? 2 : 3;
  links.forEach((link, index) => {
    if (index === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
  back.hidden = scrollY < 480 || atEnd;
}

window.addEventListener('scroll', updatePosition, { passive: true });
window.addEventListener('resize', updatePosition);
window.addEventListener('hashchange', updatePosition);
window.addEventListener('load', updatePosition);
updatePosition();
