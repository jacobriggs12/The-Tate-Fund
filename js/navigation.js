const desktop = window.matchMedia('(min-width: 1024px)');

export function initNavigation() {
  const { body } = document;
  const header = document.querySelector('.site-header');
  const toggle = header.querySelector('.nav-toggle');
  let lastY = 0;

  const setOpen = (open) => {
    body.classList.toggle('nav-open', open);
    toggle.setAttribute('aria-expanded', open);
  };

  const onScroll = () => {
    const y = window.scrollY;
    const hide = y > 160 && y > lastY
      && !body.classList.contains('nav-open')
      && !header.contains(document.activeElement);

    header.classList.toggle('is-solid', y > 24);
    header.classList.toggle('is-hidden', hide);
    lastY = y;
  };

  toggle.addEventListener('click', () => setOpen(!body.classList.contains('nav-open')));
  desktop.addEventListener('change', () => setOpen(false));

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || !body.classList.contains('nav-open')) return;
    setOpen(false);
    toggle.focus();
  });

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}
