// Компонент 1. Изолированная область видимости, без библиотек.
(() => {
  const toggle = document.querySelector('#theme-toggle');
  const status = document.querySelector('#theme-status');
  let theme = 'dark';
  try { theme = localStorage.getItem('components-theme') === 'light' ? 'light' : 'dark'; } catch {}
  function render() {
    document.documentElement.dataset.theme = theme;
    toggle.setAttribute('aria-checked', String(theme === 'dark'));
    status.textContent = theme === 'dark' ? 'Тёмная тема' : 'Светлая тема';
  }
  toggle.addEventListener('click', () => {
    theme = theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('components-theme', theme); } catch {}
    render();
  });
  render();
})();
