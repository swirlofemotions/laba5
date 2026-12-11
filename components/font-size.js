// Компонент 5. Размер меняется только в области примера.
(() => {
  const preview = document.querySelector('#font-preview');
  const output = document.querySelector('#font-value');
  const minus = document.querySelector('#font-minus');
  const plus = document.querySelector('#font-plus');
  let size = 18;
  try { const saved = Number(localStorage.getItem('components-font')); if (Number.isInteger(saved) && saved >= 14 && saved <= 30 && saved % 2 === 0) size = saved; } catch {}
  function set(value) {
    size = Math.max(14, Math.min(30, value));
    preview.style.fontSize = size + 'px'; output.textContent = size + ' px';
    minus.disabled = size === 14; plus.disabled = size === 30;
    try { localStorage.setItem('components-font', String(size)); } catch {}
  }
  minus.addEventListener('click', () => set(size - 2));
  plus.addEventListener('click', () => set(size + 2));
  document.querySelector('#font-reset').addEventListener('click', () => set(18));
  set(size);
})();
