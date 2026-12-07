
let currentInput = "0";
let firstNumber = null;
let operator = null;
let waitingForSecondNumber = false;

const result = document.getElementById("result");
const expression = document.getElementById("expression");

function updateDisplay() {
    result.textContent = currentInput;
}

function appendNumber(number) {

    if (waitingForSecondNumber) {
        currentInput = number === "." ? "0." : number;
        waitingForSecondNumber = false;
    }
    else if (number === "." && currentInput.includes(".")) {
        return;
    }
    else {
        currentInput = currentInput === "0" && number !== "."
            ? number
            : currentInput + number;
    }

    updateDisplay();
}

function chooseOperator(nextOperator) {

    const inputValue = Number(currentInput);

    if (operator && waitingForSecondNumber) {
        operator = nextOperator;
        expression.textContent = firstNumber + " " + operator;
        return;
    }

    if (firstNumber === null) {
        firstNumber = inputValue;
    }
    else if (operator) {
        const resultValue = performCalculation();

        if (resultValue === null) {
            return;
        }

        currentInput = String(resultValue);
        firstNumber = resultValue;
        updateDisplay();
    }

    operator = nextOperator;
    waitingForSecondNumber = true;

    expression.textContent = firstNumber + " " + operator;
}

function performCalculation() {

    const secondNumber = Number(currentInput);

    switch (operator) {

        case "+":
            return firstNumber + secondNumber;

        case "-":
            return firstNumber - secondNumber;

        case "*":
            return firstNumber * secondNumber;

        case "/":
            if (secondNumber === 0) {
                alert("Cannot divide by zero!");
                clearDisplay();
                return null;
            }
            return firstNumber / secondNumber;

        default:
            return secondNumber;
    }
}

function calculate() {

    if (operator === null || waitingForSecondNumber) {
        return;
    }

    const first = firstNumber;
    const second = Number(currentInput);
    const symbol = operator;

    const answer = performCalculation();

    if (answer === null) {
        return;
    }

    expression.textContent =
        first + " " + symbol + " " + second + " =";

    currentInput = String(Number(answer.toPrecision(12)));

    firstNumber = null;
    operator = null;
    waitingForSecondNumber = true;

    updateDisplay();
}

function clearDisplay() {

    currentInput = "0";
    firstNumber = null;
    operator = null;
    waitingForSecondNumber = false;

    expression.textContent = "";
    updateDisplay();
}

function deleteNumber() {

    if (waitingForSecondNumber) {
        return;
    }

    currentInput = currentInput.length > 1
        ? currentInput.slice(0, -1)
        : "0";

    if (currentInput === "-") {
        currentInput = "0";
    }

    updateDisplay();
}
