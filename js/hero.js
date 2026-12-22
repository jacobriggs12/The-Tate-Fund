import { reducedMotion } from './motion.js';

const clamp = (v) => Math.min(1, Math.max(0, v));
const lerp = (a, b, t) => a + (b - a) * t;
const ease = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

function initVideo(video) {
  if (reducedMotion) {
    video.removeAttribute('autoplay');
    video.pause();
    return;
  }

  new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) video.play().catch(() => {});
    else video.pause();
  }).observe(video);
}

export function initHero() {
  const scene = document.querySelector('.hero-scene');
  if (!scene) return;

  initVideo(scene.querySelector('.hero-video'));
  if (reducedMotion) return;

  const header = document.querySelector('.site-header');
  const stage = scene.querySelector('.hero-stage');
  const media = scene.querySelector('.hero-media');
  const copy = scene.querySelector('.hero-copy');
  const arch = {};
  let queued = false;

  function measure() {
    ['--arch-w', '--arch-h', '--arch-cy'].forEach((p) => scene.style.removeProperty(p));

    const css = getComputedStyle(scene);
    const read = (p) => parseFloat(css.getPropertyValue(p));
    const W = stage.clientWidth;
    const H = stage.clientHeight;
    let w = read('--arch-w') * W;
    let h = read('--arch-h') * H;
    let cy = read('--arch-cy') * H;

    // short screens: squeeze the arch between header and copy
    const top = Math.max(cy - h / 2, header.offsetHeight + 24);
    const floor = H - parseFloat(getComputedStyle(copy).bottom) - copy.offsetHeight - 20;
    const bottom = Math.min(cy + h / 2, floor);

    if (bottom - top > H * 0.2) {
      h = bottom - top;
      cy = top + h / 2;
      w = Math.min(w, h * 0.8);
    }

    Object.assign(arch, { w: w / W, h: h / H, cy: cy / H });
    scene.style.setProperty('--arch-w', arch.w.toFixed(4));
    scene.style.setProperty('--arch-h', arch.h.toFixed(4));
    scene.style.setProperty('--arch-cy', arch.cy.toFixed(4));
  }

  function render() {
    queued = false;
    const W = stage.clientWidth;
    const H = stage.clientHeight;
    const travel = scene.offsetHeight - H;
    if (travel <= 0) return;

    // full bleed at 78%, then hold
    const raw = clamp(-scene.getBoundingClientRect().top / (travel * 0.78));
    const p = ease(raw);

    const w = lerp(arch.w * W, W, p);
    const h = lerp(arch.h * H, H, p);
    const cy = lerp(arch.cy * H, H / 2, p);
    const top = Math.round(Math.max(0, cy - h / 2));
    const bottom = Math.round(Math.max(0, H - (cy + h / 2)));
    const side = Math.round(Math.max(0, (W - w) / 2));
    const r = Math.round((arch.w * W / 2) * (1 - p) ** 1.6);

    media.style.clipPath = `inset(${top}px ${side}px ${bottom}px ${side}px round ${r}px ${r}px 0 0)`;

    const fade = clamp(raw / 0.28);
    copy.style.opacity = 1 - fade;
    copy.style.transform = `translateY(${(fade * 24).toFixed(1)}px)`;
    copy.style.visibility = fade >= 1 ? 'hidden' : '';
  }

  const queue = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(render);
  };
  const refresh = () => {
    measure();
    queue();
  };

  measure();
  render();
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', refresh);
  window.addEventListener('load', refresh);
}
