// Day 8: Create and Access Object Properties

const student = {
    id: 101,
    name: "Aarav",
    course: "JavaScript",
    marks: 86
};

// Access properties using dot notation
console.log("Student ID:", student.id);
console.log("Student Name:", student.name);
console.log("Course:", student.course);

// Access a property using bracket notation
console.log("Marks:", student["marks"]);

// Update and add properties
student.marks = 90;
student.city = "Pune";

console.log("Updated student:", student);
