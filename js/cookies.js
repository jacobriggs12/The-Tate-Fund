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
      <svg class="cookie-icon" aria-hidden="true"><use href="/images/icons.svg#cookie"></use></svg>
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
