// Keep the campaign source when a visitor moves to the venue's scheduler or enquiry form.
const campaign = new URLSearchParams(window.location.search);
const attributionKeys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];
for (const link of document.querySelectorAll('a[href="https://lordsestate.com.au/contact/"], a[href="https://calendly.com/lordsestate/private-viewing"]')) {
  const destination = new URL(link.href);
  for (const key of attributionKeys) {
    const value = campaign.get(key);
    if (value) destination.searchParams.set(key, value);
  }
  link.href = destination.toString();
}

const film = document.getElementById('film');
const trigger = document.querySelector('.film-button');
const video = film.querySelector('video');

if (typeof film.showModal === 'function') {
  trigger.hidden = false;
  trigger.addEventListener('click', () => {
    film.showModal();
    video.play().catch(() => {});
  });
  document.getElementById('close-film').addEventListener('click', () => film.close());
  film.addEventListener('click', event => {
    if (event.target === film) {
      const rect = film.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right ||
          event.clientY < rect.top || event.clientY > rect.bottom) film.close();
    }
  });
  film.addEventListener('close', () => {
    video.pause();
    video.currentTime = 0;
    trigger.focus();
  });
}
