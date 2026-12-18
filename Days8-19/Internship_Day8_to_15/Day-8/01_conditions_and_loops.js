// Day 8: Conditions and Loops

// 1. Check whether a number is even or odd
let number = 12;

if (number % 2 === 0) {
    console.log(number + " is even.");
} else {
    console.log(number + " is odd.");
}

// 2. Find the largest of three numbers
let a = 15;
let b = 28;
let c = 19;

if (a >= b && a >= c) {
    console.log("Largest number:", a);
} else if (b >= a && b >= c) {
    console.log("Largest number:", b);
} else {
    console.log("Largest number:", c);
}

// 3. Display numbers from 1 to 5 using a for loop
for (let i = 1; i <= 5; i++) {
    console.log(i);
}

// 4. Display numbers from 1 to 5 using a while loop
let count = 1;
while (count <= 5) {
    console.log(count);
    count++;
}
