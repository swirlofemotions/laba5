// Компонент 2. Последовательные вычисления без eval и Function.
(() => {
  const block = document.querySelector('#calculator-component');
  const display = block.querySelector('#calc-display');
  const expression = block.querySelector('#calc-expression');
  let input = '0', stored = null, operation = null, fresh = false, failed = false;
  const symbols = { '+': '+', '-': '−', '*': '×', '/': '÷' };
  function reset() { input = '0'; stored = null; operation = null; fresh = false; failed = false; expression.textContent = 'Готов к вычислениям'; }
  function calculate(a, b, op) {
    if (op === '/' && b === 0) throw new Error('Деление на ноль');
    const result = op === '+' ? a + b : op === '-' ? a - b : op === '*' ? a * b : a / b;
    if (!Number.isFinite(result)) throw new Error('Слишком большое число');
    return String(Number(result.toPrecision(12)));
  }
  function key(value) {
    try {
      if (value === 'clear') reset();
      else if (/^\d$/.test(value) || value === '.') {
        if (failed) reset();
        if (fresh) { input = '0'; fresh = false; if (!operation) expression.textContent = 'Новое вычисление'; }
        if (value === '.') { if (!input.includes('.') && !input.includes('e')) input += '.'; }
        else if (input.replace(/[-.]/g, '').length < 12) input = input === '0' ? value : input === '-0' ? '-' + value : input + value;
      } else if (value === 'back') {
        if (failed) reset();
        else if (!fresh) { input = input.slice(0, -1); if (!input || input === '-') input = '0'; }
      } else if (value === 'sign') {
        if (!failed && Number(input) !== 0) input = input.startsWith('-') ? input.slice(1) : '-' + input;
      } else if (Object.hasOwn(symbols, value) && !failed) {
        if (operation && !fresh) input = calculate(stored, Number(input), operation);
        stored = Number(input); operation = value; fresh = true;
        expression.textContent = `${input.replace('.', ',')} ${symbols[value]}`;
      } else if (value === '=' && operation && !failed && !fresh) {
        const right = input;
        input = calculate(stored, Number(input), operation);
        expression.textContent = `${stored} ${symbols[operation]} ${right} =`.replaceAll('.', ',');
        stored = null; operation = null; fresh = true;
      }
    } catch (error) {
      input = 'Ошибка'; expression.textContent = error.message + '. Нажмите AC или введите число.';
      failed = true; stored = null; operation = null; fresh = true;
    }
    display.textContent = input.replace('.', ',');
  }
  block.querySelector('.keys').addEventListener('click', event => {
    const button = event.target.closest('[data-key]');
    if (button) key(button.dataset.key);
  });
  block.addEventListener('keydown', event => {
    const mapped = { Enter: '=', Escape: 'clear', Backspace: 'back', Delete: 'clear', ',': '.' };
    const value = mapped[event.key] || event.key;
    if (/^[0-9.+*/=\-]$/.test(value) || ['clear', 'back'].includes(value)) {
      event.preventDefault(); key(value);
    }
  });
})();
