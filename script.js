const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('#site-nav');
const mobileNavBackdrop = document.querySelector('.mobile-nav-backdrop');
const backToTop = document.querySelector('.back-to-top');
let menuCloseTimer = 0;

const setMenuOpen = (isOpen) => {
  window.clearTimeout(menuCloseTimer);

  if (isOpen) {
    siteNav?.classList.remove('is-closing');
    siteNav?.classList.add('is-open');
  } else {
    siteNav?.classList.remove('is-open');
    siteNav?.classList.add('is-closing');
    menuCloseTimer = window.setTimeout(() => {
      siteNav?.classList.remove('is-closing');
    }, 520);
  }

  mobileNavBackdrop?.classList.toggle('is-visible', isOpen);
  mobileNavBackdrop?.setAttribute('aria-hidden', String(!isOpen));
  menuToggle?.setAttribute('aria-expanded', String(isOpen));
  menuToggle?.setAttribute('aria-label', isOpen ? '关闭菜单' : '打开菜单');
  document.body.classList.toggle('menu-is-open', isOpen);
};

menuToggle?.addEventListener('click', () => {
  setMenuOpen(menuToggle.getAttribute('aria-expanded') !== 'true');
});

mobileNavBackdrop?.addEventListener('pointerup', () => {
  setMenuOpen(false);
});

siteNav?.addEventListener('click', (event) => {
  const target = event.target;
  if (target instanceof Element && target.closest('a')) setMenuOpen(false);
});

document.addEventListener('pointerdown', (event) => {
  if (menuToggle?.getAttribute('aria-expanded') !== 'true') return;
  const target = event.target;
  if (!(target instanceof Node)) return;
  if (!siteNav?.contains(target) && !menuToggle?.contains(target)) setMenuOpen(false);
}, true);

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuToggle?.getAttribute('aria-expanded') === 'true') {
    setMenuOpen(false);
    menuToggle?.focus();
  }
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

const typingNodes = document.querySelectorAll('[data-typing-text]');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let typingDelay = 220;

let activeTypingNode = null;

typingNodes.forEach((node) => {
  const text = node.dataset.typingText || '';
  const speed = node.classList.contains('typing-copy') ? 38 : 115;

  if (reducedMotion) {
    node.textContent = text;
    return;
  }

  let cursor = 0;
  const typeNextCharacter = () => {
    node.textContent = text.slice(0, cursor);
    cursor += 1;
    if (cursor <= text.length) window.setTimeout(typeNextCharacter, speed);
  };

  window.setTimeout(() => {
    activeTypingNode?.classList.remove('is-typing');
    activeTypingNode = node;
    node.classList.add('is-typing');
    typeNextCharacter();
  }, typingDelay);
  typingDelay += text.length * speed + 90;
});

const updateBackToTop = () => {
  backToTop?.classList.toggle('visible', window.scrollY > 480);
};

window.addEventListener('scroll', updateBackToTop, { passive: true });
updateBackToTop();

backToTop?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
