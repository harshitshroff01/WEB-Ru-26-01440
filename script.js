/* ============================================================
   Practical 4 - Unit 4: JavaScript Fundamentals
   Interactive Simple Calculator Logic
   Author : Harshit Raj | ERP No.: RU-26-01440
   ============================================================ */

// Selecting DOM elements
const num1Input = document.getElementById("num1");
const num2Input = document.getElementById("num2");
const resultBox = document.getElementById("resultBox");
const resultText = document.getElementById("resultText");

const btnAdd = document.getElementById("btnAdd");
const btnSub = document.getElementById("btnSub");
const btnMul = document.getElementById("btnMul");
const btnDiv = document.getElementById("btnDiv");
const btnClear = document.getElementById("btnClear");

// Separate functions for each mathematical operation
function addNumbers(a, b) {
    return a + b;
}

function subtractNumbers(a, b) {
    return a - b;
}

function multiplyNumbers(a, b) {
    return a * b;
}

function divideNumbers(a, b) {
    // Conditional statement to prevent division by zero
    if (b === 0) {
        return null;
    }
    return a / b;
}

// Helper function to validate inputs and display result using DOM methods
function displayMessage(message, type) {
    resultText.textContent = message;
    resultBox.classList.remove("success", "error");
    if (type) {
        resultBox.classList.add(type);
    }
}

function getValidatedNumbers() {
    const raw1 = num1Input.value.trim();
    const raw2 = num2Input.value.trim();

    if (raw1 === "" || raw2 === "") {
        displayMessage("Please enter both numbers first.", "error");
        return null;
    }

    const a = parseFloat(raw1);
    const b = parseFloat(raw2);

    if (Number.isNaN(a) || Number.isNaN(b)) {
        displayMessage("Invalid input. Please enter valid numbers.", "error");
        return null;
    }

    return { a, b };
}

function formatResult(value) {
    return Number.isInteger(value) ? value.toString() : value.toFixed(4).replace(/\.?0+$/, "");
}

// Event listeners using addEventListener()
btnAdd.addEventListener("click", function () {
    const values = getValidatedNumbers();
    if (!values) return;
    const result = addNumbers(values.a, values.b);
    displayMessage(`${values.a} + ${values.b} = ${formatResult(result)}`, "success");
});

btnSub.addEventListener("click", function () {
    const values = getValidatedNumbers();
    if (!values) return;
    const result = subtractNumbers(values.a, values.b);
    displayMessage(`${values.a} - ${values.b} = ${formatResult(result)}`, "success");
});

btnMul.addEventListener("click", function () {
    const values = getValidatedNumbers();
    if (!values) return;
    const result = multiplyNumbers(values.a, values.b);
    displayMessage(`${values.a} × ${values.b} = ${formatResult(result)}`, "success");
});

btnDiv.addEventListener("click", function () {
    const values = getValidatedNumbers();
    if (!values) return;
    const result = divideNumbers(values.a, values.b);

    if (result === null) {
        displayMessage("Error: Division by zero is not allowed!", "error");
    } else {
        displayMessage(`${values.a} ÷ ${values.b} = ${formatResult(result)}`, "success");
    }
});

btnClear.addEventListener("click", function () {
    num1Input.value = "";
    num2Input.value = "";
    displayMessage("Enter two numbers and choose an operation", "");
    num1Input.focus();
});
