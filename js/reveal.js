import { reducedMotion } from './motion.js';

const CARDS = '.sectors > li, .pf-grid > li, .st-panel, .terms-panel, .principles > div, .explore-item, .st-areas';
const CLIPS = '.spread-media, .media-corner, .ct-media, .st-row-media';
const TEXT = [
  'main h3', 'main p', 'main .btn', 'main address',
  '.values li', '.spread-links li', '.ct-rows li',
  '.footer-row > *', '[data-reveal]',
].join(', ');

const STEP = { words: 260, card: 140 };

function clipSide(el) {
  const { left, width } = el.getBoundingClientRect();
  if (width > window.innerWidth * 0.7) return 'clip';
  return left + width / 2 < window.innerWidth / 2 ? 'clip-left' : 'clip-right';
}

function splitWords(heading) {
  const words = heading.textContent.trim().split(/\s+/).map((word, i) => {
    const outer = document.createElement('span');
    const inner = document.createElement('span');
    outer.className = 'mw';
    inner.textContent = word;
    inner.style.setProperty('--wi', Math.min(i, 14));
    outer.append(inner);
    return outer;
  });
  heading.replaceChildren(...words.flatMap((w, i) => (i ? [' ', w] : [w])));
}

export function initReveal() {
  if (reducedMotion) return;

  const tagged = [];
  const tag = (selector, type) => {
    document.querySelectorAll(selector).forEach((el) => {
      if (el.closest('header, dialog, .hero-media') || tagged.some((t) => t.contains(el) || el.contains(t))) return;
      el.dataset.m = typeof type === 'function' ? type(el) : type;
      tagged.push(el);
    });
  };

  // order matters, first match wins
  tag(CARDS, 'card');
  tag(CLIPS, clipSide);
  tag('.footer-mark', 'clip-left');
  tag('main h1, main h2', 'words');
  tag(TEXT, 'up');

  tagged.forEach((el) => {
    if (el.dataset.m === 'words') splitWords(el);
    if (el.closest('.hero-copy')) el.dataset.mHero = '';
  });
  document.documentElement.classList.add('motion');

  // clipped elements have no visible area, watch the parent instead
  const hosts = new Map();

  const observer = new IntersectionObserver((entries) => {
    const entering = [];

    entries.forEach(({ target, isIntersecting }) => {
      (hosts.get(target) ?? [target]).forEach((el) => {
        if (!isIntersecting) el.classList.remove('is-in');
        else if (!el.classList.contains('is-in')) entering.push(el);
      });
    });

    entering.sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));

    let delay = 0;
    entering.forEach((el, i) => {
      const base = 'mHero' in el.dataset ? 350 : 0;
      el.style.setProperty('--md', `${base + delay}ms`);
      delay += STEP[el.dataset.m] ?? 120;
      if (i >= 6) delay = Math.min(delay, 840);
    });

    requestAnimationFrame(() => entering.forEach((el) => el.classList.add('is-in')));
  }, { rootMargin: '0px 0px -8% 0px' });

  tagged.forEach((el) => {
    if (!el.dataset.m.startsWith('clip')) {
      observer.observe(el);
      return;
    }
    const host = el.parentElement;
    hosts.set(host, [...(hosts.get(host) ?? []), el]);
    observer.observe(host);
  });
}
