const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
const backToTop = document.querySelector('.back-to-top');

menuToggle?.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

document.querySelectorAll('.nav a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
document.querySelector('#year').textContent = new Date().getFullYear();

// Advance the ticker using its measured group width. This keeps the desktop
// loop seamless instead of depending on a CSS animation reset.
const tickerTrack = document.querySelector('.ticker-track');
const tickerGroup = tickerTrack?.querySelector('.ticker-group');

if (tickerTrack && tickerGroup) {
  let groupWidth = 0;
  let traveled = 0;
  let previousTime = performance.now();

  const measureTicker = () => {
    const nextWidth = tickerGroup.getBoundingClientRect().width;
    if (!nextWidth) return;
    if (groupWidth) traveled = (traveled / groupWidth) * nextWidth;
    groupWidth = nextWidth;
    tickerTrack.style.transform = `translate3d(${traveled - groupWidth}px, 0, 0)`;
  };

  const tickerFrame = (time) => {
    const elapsed = Math.min(time - previousTime, 50);
    previousTime = time;
    if (groupWidth) {
      const duration = window.matchMedia('(max-width: 800px)').matches ? 11 : 14;
      traveled = (traveled + (groupWidth * elapsed) / (duration * 1000)) % groupWidth;
      tickerTrack.style.transform = `translate3d(${traveled - groupWidth}px, 0, 0)`;
    }
    window.requestAnimationFrame(tickerFrame);
  };

  measureTicker();
  new ResizeObserver(measureTicker).observe(tickerGroup);
  window.requestAnimationFrame(tickerFrame);
}

const updateBackToTop = () => {
  backToTop?.classList.toggle('visible', window.scrollY > 420);
};

window.addEventListener('scroll', updateBackToTop, { passive: true });
updateBackToTop();

backToTop?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
