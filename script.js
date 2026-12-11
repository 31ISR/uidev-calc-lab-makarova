<<<<<<< HEAD
const buttons = document.querySelectorAll('.button');
const display = document.querySelector('#display');
let currentExpression = '';

function buttonClick(event) {
    const btn = event.currentTarget;
    const value = btn.textContent;
    const id = btn.id;

    if (id === 'clear') {
        currentExpression = '';
        display.textContent = '0';
        return;
    }

    if (value === '=') {
        try {
            const formatted = currentExpression
                .replaceAll('×', '*')
                .replaceAll('÷', '/')
                .replaceAll('−', '-');

            const result = Function('"use strict"; return (' + formatted + ')')();
            if (!Number.isFinite(result)) throw new Error('Invalid');
            display.textContent = result;
            currentExpression = String(result);
        } catch {
            display.textContent = 'ошибка';
            currentExpression = '';
        }
        return;
    }

    if (id === 'plus-minus') {
        const match = currentExpression.match(/(.*?)(-?\d*\.?\d+)$/);
        if (match) {
            const num = match[1];
            const num2 = match[2];
            const me = num2.startsWith('-')
                ? num2.slice(1)
                : '-' + num2;
            currentExpression = num + me;
            display.textContent = currentExpression || '0';
        }
        return;
    }

    if (id === 'percent') {
        try {
            const opMatch = currentExpression.match(/^(.*?)([+\-−×÷])(\d*\.?\d+)$/);
            if (opMatch) {
                const base = parseFloat(opMatch[1]);
                const percentVal = parseFloat(opMatch[3]);
                const calculated = (base / 100) * percentVal;
                currentExpression = opMatch[1] + opMatch[2] + calculated;
            } else {
                const res = parseFloat(currentExpression) / 100;
                currentExpression = String(res);
            }
            display.textContent = currentExpression || '0';
        } catch {
            display.textContent = 'ошибка';
        }
        return;
    }

    if (currentExpression === '0' && !['+', '-', '×', '÷', '−', '.'].includes(value)) {
=======
const display = document.querySelector('.display')
const buttons = document.querySelectorAll('.button');

let currentExpression = '';
let resetDisplay = false;

function handleButton(event){
    const button = event.target;
    const value = button.textContent; 
    if (value === 'AC') {
        clearDisplay();
    } else if (value === '+/-') {
        toggleSign();
    } else if (value === '%') {
        calculatePercent();
    } else if (value === '=') {
        calculateResult();
    } else if (['+', '−', '×', '÷'].includes(value)) {
        addOperator(value);
    } else {
        addNumberOrDecimal(value);
    }
}

function clearDisplay(){
    currentExpression = '';
    display.textContent = '0'
    resetDisplay = false;
}

function toggleSign() {
    if (currentExpression !== '' && !['+', '−', '×', '÷'].includes(currentExpression.slice(-1))) {
        calculateResult();
    }
    const currentValue = display.textContent;
    if (currentValue !== '0' && currentValue !== 'Error') {
        if (currentValue.startsWith('-')) {
            display.textContent = currentValue.substring(1);
        } else {
            display.textContent = '-' + currentValue;
        }
        currentExpression = display.textContent;
        shouldResetDisplay = true; 
    }
}

function calcPercent(){
    if (currentExpression === '' || currentExpression === 'Error') return;
    try {
        let tempExpr = currentExpression
        .replaceAll('×', '*')
        .replaceAll('÷', '/')
        .replaceAll('−', '-');
        let result = eval(tempExpr);
        currentExpression = String(result) + '%';
        isplay.textContent = currentExpression;
        shouldResetDisplay = false; // Разрешаем дописывать следующее число
    } catch (e) {
        display.textContent = 'Error';
    }
}

function addOperator(operator){
    const last = currentExpression.slice(-1);
    if (['+', '−', '×', '÷'].includes(lastChar)){
        currentExpression = currentExpression.slice(0, -1) + operator;
    } else{
        currentExpression += operator;
    }
    display.textContent = currentExpression;
    resetDisplay = false;
}

function addNumberOrDecimal(value) {
    if (shouldResetDisplay) {
        currentExpression = '';
        display.textContent = '0';
        shouldResetDisplay = false;
    }
    const currentValue = display.textContent;
    if (value === '.') {
        const parts = currentExpression.split(/[\+\−\×\÷]/);
        const currentNumberPart = parts[parts.length - 1];
        if (currentNumberPart.includes('.')) return;
    }
    if (currentValue === '0' && value !== '.') {
>>>>>>> e44af7ba52730947adca3bb188e28276efbfdceb
        currentExpression = value;
    } else {
        currentExpression += value;
    }
<<<<<<< HEAD
    display.textContent = currentExpression;
}

buttons.forEach(btn => btn.addEventListener('click', buttonClick));
=======
    
    display.textContent = currentExpression;
}

function calculateResult(){
 if (currentExpression === '') return;
    try {
        let expressionEval = currentExpression;
        if (expressionEval.includes('%')) {
            expressionEval = processPercentages(expressionEval);
        }
        expressionEval = expressionEval
            .replaceAll('×', '*')
            .replaceAll('÷', '/')
            .replaceAll('−', '-');

        const result = eval(expressionEval);
        const rounded = Math.round(result * 1000000000) / 1000000000;
        display.textContent = rounded.toString();
        currentExpression = rounded.toString();
        shouldResetDisplay = true; 
    } catch (e) {
        display.textContent = 'Error';
        currentExpression = '';
    }
}

function processPercentages(str){
    const parts = str.split('%');
    if (parts.length === 2 && parts [0] != '' && parts[1] !== ''){
        const num1 = parseFloat(part[0]);
        const num2 = parseFloat(parts[1]);
        return String((num1/100)*num2);
    }
    return str.replace('&', '');
}
buttons.forEach(button => {
    button.addEventListener('click', handleButton);
});
>>>>>>> e44af7ba52730947adca3bb188e28276efbfdceb
