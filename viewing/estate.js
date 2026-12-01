const incoming = new URLSearchParams(location.search);
const campaignKeys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];
for (const link of document.querySelectorAll('[data-campaign]')) {
  const target = new URL(link.href);
  for (const key of campaignKeys) {
    if (incoming.get(key)) target.searchParams.set(key, incoming.get(key));
  }
  link.href = target.toString();
}

const masthead = document.querySelector('.masthead');
function updateMasthead() {
  masthead.classList.toggle('scrolled', window.scrollY > 18);
}
updateMasthead();
window.addEventListener('scroll', updateMasthead, { passive: true });

const menu = document.querySelector('#menu');
const menuOpen = document.querySelector('.menu-open');
if (typeof menu.showModal === 'function') {
  menuOpen.hidden = false;
  menuOpen.addEventListener('click', () => menu.showModal());
  menu.querySelector('.menu-close').addEventListener('click', () => menu.close());
  menu.querySelector('nav').addEventListener('click', event => {
    if (event.target.closest('a')) menu.close();
  });
  menu.addEventListener('click', event => {
    if (event.target === menu && event.clientX > menu.getBoundingClientRect().right) menu.close();
  });
}

const motion = document.querySelector('.motion');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let paused = reducedMotion.matches;
try {
  paused = paused || localStorage.getItem('lords-estate-motion') === 'paused';
} catch {}
function updateMotion() {
  document.documentElement.classList.toggle('motion-paused', paused);
  motion.setAttribute('aria-pressed', String(paused));
  motion.setAttribute('aria-label', paused ? 'Play animations' : 'Pause animations');
  motion.title = motion.getAttribute('aria-label');
  motion.firstElementChild.textContent = paused ? '▷' : 'Ⅱ';
  motion.hidden = reducedMotion.matches;
}
updateMotion();
motion.addEventListener('click', () => {
  paused = !paused;
  try { localStorage.setItem('lords-estate-motion', paused ? 'paused' : 'playing'); } catch {}
  updateMotion();
});
reducedMotion.addEventListener('change', event => {
  paused = event.matches;
  updateMotion();
});

const card = document.querySelector('.flip');
card.hidden = false;
document.querySelector('.turn-hint').hidden = false;
card.addEventListener('click', () => {
  const reverse = card.getAttribute('aria-pressed') === 'false';
  card.setAttribute('aria-pressed', String(reverse));
  card.setAttribute('aria-label', reverse ? 'Show the chapel photograph' : 'Turn the chapel card');
});

const album = document.querySelector('.album-intro');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      album.classList.add('arrived');
      observer.disconnect();
    }
  }, { threshold: 0.3 });
  observer.observe(album);
}

const film = document.querySelector('#film');
const filmLink = document.querySelector('.film-link');
if (typeof film.showModal === 'function') {
  const player = film.querySelector('video');
  filmLink.addEventListener('click', event => {
    event.preventDefault();
    film.showModal();
    player.play().catch(() => {});
  });
  film.querySelector('.film-close').addEventListener('click', () => film.close());
  film.addEventListener('close', () => {
    player.pause();
    player.currentTime = 0;
    filmLink.focus();
  });
  film.addEventListener('click', event => {
    if (event.target !== film) return;
    const bounds = film.getBoundingClientRect();
    if (event.clientY < bounds.top || event.clientY > bounds.bottom ||
        event.clientX < bounds.left || event.clientX > bounds.right) film.close();
  });
}
