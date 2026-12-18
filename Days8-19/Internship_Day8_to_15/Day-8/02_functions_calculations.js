// Day 8: Functions for Basic Calculations

function add(first, second) {
    return first + second;
}

function subtract(first, second) {
    return first - second;
}

function multiply(first, second) {
    return first * second;
}

function divide(first, second) {
    if (second === 0) {
        return "Cannot divide by zero.";
    }
    return first / second;
}

console.log("Addition:", add(20, 5));
console.log("Subtraction:", subtract(20, 5));
console.log("Multiplication:", multiply(20, 5));
console.log("Division:", divide(20, 5));
