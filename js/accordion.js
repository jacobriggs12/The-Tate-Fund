export function initAccordion() {
  const root = document.querySelector('.st-areas');
  if (!root) return;

  const items = [...root.querySelectorAll('.st-area')];

  root.classList.add('is-accordion');
  root.addEventListener('click', (e) => {
    const toggle = e.target.closest('.st-area-toggle');
    if (!toggle) return;

    const current = toggle.closest('.st-area');
    const open = !current.classList.contains('is-open');

    items.forEach((item) => {
      const on = item === current && open;
      item.classList.toggle('is-open', on);
      item.querySelector('.st-area-toggle').setAttribute('aria-expanded', on);
    });
  });
}
