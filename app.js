document.addEventListener('DOMContentLoaded', () => {
  let currentInput = '';
  let firstNumber = null;
  let operator = '';
  const calculator = document.querySelector('#calculator');
  const display = document.querySelector('.display');

  if (!calculator || !display) {
    console.error('Calculator or display element not found.');
    return;
  }

  display.innerText = '0';

  calculator.addEventListener('click', (event) => {
    if (!event.target.classList.contains('button')) return;
    const value = event.target.innerText;

    if (event.target.classList.contains('number')) {
      if (currentInput === '0' && value === '0') return;
      if (currentInput === '0' && value !== '0') currentInput = '';
      currentInput += value;
      display.innerText = currentInput || '0';
      console.log('Current Input:', currentInput);
    }

    else if (value === '.') {
      if (!currentInput.includes('.')) {
        currentInput += currentInput ? '.' : '0.';
        display.innerText = currentInput;
        console.log('Current Input:', currentInput);
      }
    }

    else if (value === 'C') {
      currentInput = '';
      firstNumber = null;
      operator = '';
      display.innerText = '0';
      console.log('Cleared');
    }

    else if (event.target.classList.contains('operator') && ['+', '-', '*', '/'].includes(value)) {
      if (currentInput) {
        firstNumber = parseFloat(currentInput);
        operator = value;
        currentInput = '';
        display.innerText = firstNumber;
        console.log('Operator:', operator, 'First Number:', firstNumber);
      }
    }

    else if (event.target.classList.contains('equals')) {
      if (firstNumber !== null && operator && currentInput) {
        const secondNumber = parseFloat(currentInput);
        let result;
        switch (operator) {
          case '+':
            result = firstNumber + secondNumber;
            break;
          case '-':
            result = firstNumber - secondNumber;
            break;
          case '*':
            result = firstNumber * secondNumber;
            break;
          case '/':
            result = secondNumber !== 0 ? firstNumber / secondNumber : 'Error';
            break;
          default:
            return;
        }

        result = Number.isFinite(result) ? Number(result.toFixed(8)) : result;
        display.innerText = result;
        currentInput = result.toString();
        firstNumber = null;
        operator = '';
        console.log('Result:', result);
      }
    }
  });
});