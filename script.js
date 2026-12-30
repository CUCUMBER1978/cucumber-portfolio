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
  const tops = sections.map(section => section.getBoundingClientRect().top);
  let current = tops.findLastIndex(top => top <= cutoff);
  // In a tall viewport several destinations can share the same scroll limit.
  if (atEnd) {
    const target = links.findIndex(link => link.hash === location.hash);
    if (target >= 0 && tops[target] >= header.offsetHeight - 2) current = target;
    else current = scrollY > 0 ? sections.length - 1 : 0;
  }
  links.forEach((link, index) => {
    if (index === current && !link.hasAttribute('aria-current')) link.setAttribute('aria-current', 'location');
    else if (index !== current) link.removeAttribute('aria-current');
  });
  back.hidden = scrollY < 480 || atEnd;
}

window.addEventListener('scroll', updatePosition, { passive: true });
window.addEventListener('resize', updatePosition);
window.addEventListener('hashchange', updatePosition);
window.addEventListener('load', updatePosition);
updatePosition();
