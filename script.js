const display = document.getElementById('calc-display');
let currentInput = '0';   
let previousInput = null; 
let operator = null;      
let shouldResetDisplay = false; 

function appendNumber(number) {
    if (shouldResetDisplay) {
        currentInput = '';
        shouldResetDisplay = false;
    }
    if (number === '.' && currentInput.includes('.')) return;
    if (currentInput === '0' && number !== '.') {
        currentInput = number; 
    } else {
        currentInput += number; 
    }
    updateDisplay();
}

function handleOperator(op) {
    if (op === '+/-') {
        currentInput = (parseFloat(currentInput) * -1).toString();
        updateDisplay();
        return;
    }
    if (op === '%') {
        currentInput = (parseFloat(currentInput) / 100).toString();
        updateDisplay();
        return;
    }
    if (operator !== null && !shouldResetDisplay) {
        calculateResult();
    }
    previousInput = currentInput;
    operator = op;
    shouldResetDisplay = true; 
}

function calculateResult() {
    if (operator === null || shouldResetDisplay) return;
    if (operator === '/' && currentInput === '0') {
        alert("Cannot divide by zero!"); 
        clearDisplay();
        return;
    }

    let result;
    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput);

    switch (operator) {
        case '+': result = prev + current; break;
        case '-': result = prev - current; break;
        case '*': result = prev * current; break;
        case '/': result = prev / current; break;
        default: return;
    }

    result = Math.round(result * 1000000000) / 1000000000;

    currentInput = result.toString();
    operator = null;
    previousInput = null;
    updateDisplay();
}

function clearDisplay() {
    currentInput = '0';
    previousInput = null;
    operator = null;
    shouldResetDisplay = false;
    updateDisplay();
}

function updateDisplay() {
    if (currentInput.length > 9) {
        display.value = currentInput.substring(0, 9);
    } else {
        display.value = currentInput;
    }
}