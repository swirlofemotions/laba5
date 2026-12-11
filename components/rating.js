// Компонент 4. Просмотр при наведении и сохранение выбранной оценки.
(() => {
  const block = document.querySelector('#rating-component');
  const stars = [...block.querySelectorAll('[data-rating]')];
  const status = block.querySelector('#rating-status');
  let rating = 0;
  try { const saved = Number(localStorage.getItem('components-rating')); if (Number.isInteger(saved) && saved >= 0 && saved <= 5) rating = saved; } catch {}
  function paint(value = rating) {
    stars.forEach((star, i) => { star.classList.toggle('lit', i < value); star.setAttribute('aria-pressed', String(i + 1 === rating)); });
  }
  function select(value) {
    rating = value;
    try { localStorage.setItem('components-rating', String(rating)); } catch {}
    status.textContent = rating ? `Ваша оценка: ${rating} из 5` : 'Пока без оценки';
    paint();
  }
  stars.forEach(star => {
    const value = Number(star.dataset.rating);
    star.addEventListener('mouseenter', () => paint(value));
    star.addEventListener('focus', () => paint(value));
    star.addEventListener('blur', () => paint());
    star.addEventListener('click', () => select(value));
    star.addEventListener('keydown', event => {
      if (['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) {
        event.preventDefault();
        const next = event.key === 'Home' ? 1 : event.key === 'End' ? 5 : Math.max(1, Math.min(5, value + (event.key === 'ArrowRight' ? 1 : -1)));
        stars[next - 1].focus(); select(next);
      }
    });
  });
  block.querySelector('.stars').addEventListener('mouseleave', () => paint());
  block.querySelector('#rating-reset').addEventListener('click', () => select(0));
  select(rating);
})();
