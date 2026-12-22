export function initDialogs() {
  document.querySelectorAll('[data-dialog]').forEach((card) => {
    const dialog = document.getElementById(card.dataset.dialog);

    card.addEventListener('click', () => dialog.showModal());
    dialog.addEventListener('close', () => card.focus());
    dialog.addEventListener('click', (e) => {
      // backdrop clicks hit the dialog itself
      if (e.target === dialog || e.target.closest('.dialog-close')) dialog.close();
    });
  });
}
