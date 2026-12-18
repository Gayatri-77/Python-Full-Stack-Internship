// Day 8: Basic Problem-Solving Programs

// 1. Calculate factorial
const value = 5;
let factorial = 1;

for (let i = 1; i <= value; i++) {
    factorial *= i;
}
console.log("Factorial of", value, "is", factorial);

// 2. Check whether a number is prime
const primeNumber = 17;
let isPrime = primeNumber > 1;

for (let i = 2; i <= Math.sqrt(primeNumber); i++) {
    if (primeNumber % i === 0) {
        isPrime = false;
        break;
    }
}
console.log(primeNumber, isPrime ? "is prime." : "is not prime.");

// 3. Reverse a number
let originalNumber = 1234;
let temporaryNumber = originalNumber;
let reversedNumber = 0;

while (temporaryNumber > 0) {
    const digit = temporaryNumber % 10;
    reversedNumber = reversedNumber * 10 + digit;
    temporaryNumber = Math.floor(temporaryNumber / 10);
}
console.log("Reverse of", originalNumber, "is", reversedNumber);
