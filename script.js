const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
const backToTop = document.querySelector('.back-to-top');

menuToggle?.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

document.querySelectorAll('.nav a').forEach((link) => {
  link.addEventListener('click', () => {
    nav?.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  });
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
