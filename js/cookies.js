import { loadAnalytics } from './analytics.js';

// placeholder, swap for the final copy
const MESSAGE = 'By clicking ‘Accept’, you agree to the storing of cookies on your device to enhance site navigation, analyze site usage, and assist in our marketing efforts.';
const KEY = 'tate-cookie-consent';

const store = {
  get() {
    try { return localStorage.getItem(KEY); } catch { return null; }
  },
  set(value) {
    try { localStorage.setItem(KEY, value); } catch { /* private mode */ }
  },
};

function render() {
  const banner = document.createElement('section');
  banner.className = 'cookie';
  banner.setAttribute('aria-label', 'Cookie consent');
  banner.innerHTML = `
    <div class="cookie-body">
      <svg class="cookie-icon" viewBox="0 0 32 32" aria-hidden="true">
        <path d="M16.5 4A12 12 0 1 0 28 15.5a4.5 4.5 0 0 1-5.6-4.9 4.8 4.8 0 0 1-5.9-6.6z"/>
        <path stroke-width="3" d="M11.5 12h.01M10.5 19h.01M16.5 16.5h.01M16 23h.01M22 19.5h.01"/>
      </svg>
      <p class="cookie-text">${MESSAGE}</p>
    </div>
    <div class="cookie-actions">
      <button class="btn" type="button" data-choice="declined">Decline</button>
      <button class="btn" type="button" data-choice="accepted">Accept</button>
    </div>`;
  document.querySelector('.skip').after(banner);
  return banner;
}

export function initCookies() {
  const saved = store.get();
  if (saved === 'accepted') loadAnalytics();
  if (saved) return;

  const banner = render();
  const root = document.documentElement;
  const reserve = () => root.style.setProperty('--cookie-h', `${banner.offsetHeight + 16}px`);

  reserve();
  window.addEventListener('resize', reserve);
  document.fonts?.ready.then(() => banner.isConnected && reserve());

  banner.addEventListener('click', ({ target }) => {
    const { choice } = target.dataset;
    if (!choice) return;

    store.set(choice);
    if (choice === 'accepted') loadAnalytics();

    window.removeEventListener('resize', reserve);
    banner.remove();
    root.style.removeProperty('--cookie-h');
    window.dispatchEvent(new Event('resize'));
  });
}
