export function initExplore() {
  const items = [...document.querySelectorAll('.explore-item')];

  items.forEach((item) => {
    const activate = () => items.forEach((el) => el.classList.toggle('is-active', el === item));
    item.addEventListener('mouseenter', activate);
    item.querySelector('a').addEventListener('focus', activate);
  });
}
