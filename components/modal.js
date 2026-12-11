// Компонент 3. Нативный dialog удерживает фокус и поддерживает Escape.
(() => {
  const dialog = document.querySelector('#demo-modal');
  const open = document.querySelector('#modal-open');
  open.addEventListener('click', () => { dialog.showModal(); });
  for (const id of ['#modal-close', '#modal-done']) {
    document.querySelector(id).addEventListener('click', () => dialog.close());
  }
  dialog.addEventListener('click', event => {
    const box = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom)) dialog.close();
  });
  dialog.addEventListener('close', () => open.focus());
})();
