export function initTabs() {
  const root = document.querySelector('.st-areas');
  if (!root) return;

  const list = root.querySelector('.st-tabs');
  const tabs = [...root.querySelectorAll('.st-tab')];
  const panels = root.querySelectorAll('.st-area');

  const select = (index) => {
    tabs.forEach((tab, i) => {
      tab.setAttribute('aria-selected', i === index);
      tab.tabIndex = i === index ? 0 : -1;
      panels[i].hidden = i !== index;
    });
  };

  list.addEventListener('click', (e) => {
    const index = tabs.indexOf(e.target);
    if (index >= 0) select(index);
  });

  list.addEventListener('keydown', (e) => {
    const i = tabs.indexOf(document.activeElement);
    const next = {
      ArrowRight: i + 1,
      ArrowDown: i + 1,
      ArrowLeft: i - 1,
      ArrowUp: i - 1,
      Home: 0,
      End: -1,
    }[e.key];
    if (next === undefined) return;

    e.preventDefault();
    const target = (next + tabs.length) % tabs.length;
    select(target);
    tabs[target].focus();
  });

  root.classList.add('is-tabs');
  list.hidden = false;
  select(0);
}
