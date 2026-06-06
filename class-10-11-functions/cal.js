// Pure functions - no global state
const add = (a, b) => a + b;
const subtract = (a, b) => a - b;
const multiply = (a, b) => a * b;
const divide = (a, b) => {
    if (b === 0) throw new Error("Cannot divide by zero");
    return a / b;
};

const squareRoot = (a) => {
    if (a < 0) throw new Error("Cannot take square root of negative number");
    return Math.sqrt(a);
};

const power = (a, b) => Math.pow(a, b);

const factorial = (n) => {
    if (n < 0) throw new Error("Factorial not defined for negative numbers");
    if (n > 170) throw new Error("Number too large (max 170)");
    if (!Number.isInteger(n)) throw new Error("Factorial requires integer");
    if (n === 0 || n === 1) return 1;
    let result = 1;
    for (let i = 2; i <= n; i++) result *= i;
    return result;
};

// Higher-order function for operation selection
const createCalculator = (operation) => {
    return (...args) => operation(...args);
};

// Calculator state (minimal UI state only)
let currentValue = "0";
let previousValue = null;
let currentOperator = null;
let waitingForOperand = false;

// DOM elements
const expressionEl = document.getElementById("expression");
const resultEl = document.getElementById("result");

// Update display
function updateDisplay(value, expression = "") {
    resultEl.textContent = value;
    expressionEl.textContent = expression;
}

// Execute calculation with error handling
function calculate(operator, a, b) {
    let operation;
    
    switch(operator) {
        case '+': operation = createCalculator(add); break;
        case '-': operation = createCalculator(subtract); break;
        case '*': operation = createCalculator(multiply); break;
        case '/': operation = createCalculator(divide); break;
        default: throw new Error("Invalid operator");
    }
    
    return operation(a, b);
}

// Scientific operations
function scientificOperation(action, value) {
    let operation;
    
    switch(action) {
        case 'sqrt': operation = createCalculator(squareRoot); break;
        case 'power': 
            // For power, we need two values
            if (previousValue === null) {
                previousValue = value;
                currentValue = "xʸ";
                waitingForOperand = true;
                updateDisplay(currentValue, `${value} ^`);
                return null;
            }
            operation = createCalculator(power);
            const result = operation(previousValue, value);
            previousValue = null;
            return result;
        case 'factorial': operation = createCalculator(factorial); break;
        default: throw new Error("Invalid scientific operation");
    }
    
    return operation(value);
}

// Handle number input
function inputNumber(num) {
    if (waitingForOperand) {
        currentValue = num;
        waitingForOperand = false;
    } else {
        currentValue = currentValue === "0" ? num : currentValue + num;
    }
    updateDisplay(currentValue);
}

// Handle decimal point
function inputDecimal() {
    if (waitingForOperand) {
        currentValue = "0.";
        waitingForOperand = false;
    } else if (!currentValue.includes(".")) {
        currentValue += ".";
    }
    updateDisplay(currentValue);
}

// Handle operator
function handleOperator(operator) {
    const inputValue = parseFloat(currentValue);
    
    if (previousValue !== null && currentOperator !== null && !waitingForOperand) {
        try {
            const result = calculate(currentOperator, previousValue, inputValue);
            previousValue = result;
            currentValue = String(result);
            updateDisplay(currentValue, `${previousValue} ${operator}`);
        } catch (error) {
            updateDisplay("Error", error.message);
            clearAll();
            return;
        }
    } else {
        previousValue = inputValue;
    }
    
    currentOperator = operator;
    waitingForOperand = true;
    updateDisplay(currentValue, `${previousValue} ${operator}`);
}

// Handle equals
function handleEquals() {
    if (currentOperator === null || waitingForOperand) return;
    
    const inputValue = parseFloat(currentValue);
    
    try {
        const result = calculate(currentOperator, previousValue, inputValue);
        currentValue = String(result);
        updateDisplay(currentValue, `${previousValue} ${currentOperator} ${inputValue} =`);
        previousValue = null;
        currentOperator = null;
        waitingForOperand = true;
    } catch (error) {
        updateDisplay("Error", error.message);
        clearAll();
    }
}

// Handle scientific operations
function handleScientific(action) {
    const inputValue = parseFloat(currentValue);
    
    try {
        let result;
        if (action === 'power') {
            result = scientificOperation(action, inputValue);
            if (result !== null) {
                currentValue = String(result);
                updateDisplay(currentValue, `${action}(${inputValue}) =`);
                waitingForOperand = true;
            }
        } else {
            result = scientificOperation(action, inputValue);
            currentValue = String(result);
            updateDisplay(currentValue, `${action}(${inputValue}) =`);
            waitingForOperand = true;
        }
    } catch (error) {
        updateDisplay("Error", error.message);
        clearAll();
    }
}

// Clear everything
function clearAll() {
    currentValue = "0";
    previousValue = null;
    currentOperator = null;
    waitingForOperand = false;
    updateDisplay(currentValue);
}

// Event listeners
document.querySelectorAll(".number").forEach(btn => {
    btn.addEventListener("click", () => {
        const num = btn.dataset.number;
        if (num === ".") inputDecimal();
        else inputNumber(num);
    });
});

document.querySelectorAll(".operator").forEach(btn => {
    btn.addEventListener("click", () => {
        handleOperator(btn.dataset.operator);
    });
});

document.querySelector(".equals").addEventListener("click", handleEquals);

document.querySelectorAll(".scientific").forEach(btn => {
    btn.addEventListener("click", () => {
        handleScientific(btn.dataset.action);
    });
});

document.querySelector(".clear").addEventListener("click", clearAll);

// Keyboard support
document.addEventListener("keydown", (e) => {
    if (e.key >= "0" && e.key <= "9") inputNumber(e.key);
    if (e.key === ".") inputDecimal();
    if (e.key === "+") handleOperator("+");
    if (e.key === "-") handleOperator("-");
    if (e.key === "*") handleOperator("*");
    if (e.key === "/") handleOperator("/");
    if (e.key === "Enter") handleEquals();
    if (e.key === "Escape") clearAll();
});