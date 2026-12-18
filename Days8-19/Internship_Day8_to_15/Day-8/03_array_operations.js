// Day 8: Basic Array Operations

const marks = [78, 85, 92, 67, 88];

console.log("All marks:", marks);
console.log("First mark:", marks[0]);

// Add an item
marks.push(95);
console.log("After adding:", marks);

// Remove the last item
marks.pop();
console.log("After removing:", marks);

// Find the total and average
let total = 0;
for (let i = 0; i < marks.length; i++) {
    total += marks[i];
}

const average = total / marks.length;
console.log("Total marks:", total);
console.log("Average marks:", average);
