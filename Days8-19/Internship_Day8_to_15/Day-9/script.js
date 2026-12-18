// Student records are stored in an array while the page is open.
let students = [];

// Select the HTML elements needed by JavaScript.
const studentForm = document.getElementById("studentForm");
const studentNameInput = document.getElementById("studentName");
const studentCourseInput = document.getElementById("studentCourse");
const nameError = document.getElementById("nameError");
const courseError = document.getElementById("courseError");
const formMessage = document.getElementById("formMessage");
const searchInput = document.getElementById("searchInput");
const studentTableBody = document.getElementById("studentTableBody");
const studentCount = document.getElementById("studentCount");
const searchMessage = document.getElementById("searchMessage");
const loadApiButton = document.getElementById("loadApiButton");
const apiStatus = document.getElementById("apiStatus");
const apiResult = document.getElementById("apiResult");

// Display records with map() and update the count with reduce().
const displayStudents = (records) => {
    if (records.length === 0) {
        studentTableBody.innerHTML = `
            <tr class="empty-row">
                <td colspan="3">No matching records found.</td>
            </tr>`;
    } else {
        studentTableBody.innerHTML = records.map(({ id, name, course }) => `
            <tr>
                <td>${escapeHTML(name)}</td>
                <td>${escapeHTML(course)}</td>
                <td><button class="delete-button" type="button" data-id="${id}">Remove</button></td>
            </tr>
        `).join("");
    }

    const total = records.reduce((count) => count + 1, 0);
    studentCount.textContent = total;
};

// Escape user-entered text before inserting it into the table.
const escapeHTML = (value) => {
    const element = document.createElement("span");
    element.textContent = value;
    return element.innerHTML;
};

// Form-submission event: validate and add a record.
studentForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = studentNameInput.value.trim();
    const course = studentCourseInput.value.trim();
    nameError.textContent = "";
    courseError.textContent = "";
    formMessage.textContent = "";

    let isValid = true;
    if (name === "") {
        nameError.textContent = "Please enter the student name.";
        isValid = false;
    }
    if (course === "") {
        courseError.textContent = "Please enter the course.";
        isValid = false;
    }
    if (!isValid) return;

    const newStudent = { id: Date.now(), name, course };
    students = [...students, newStudent]; // Spread syntax creates an updated array.

    displayStudents(getFilteredStudents());
    formMessage.textContent = "Student added successfully.";
    studentForm.reset();
    studentNameInput.focus();
});

// Event delegation handles Remove buttons created dynamically.
studentTableBody.addEventListener("click", (event) => {
    if (event.target.matches(".delete-button")) {
        const studentId = Number(event.target.dataset.id);
        students = students.filter(({ id }) => id !== studentId);
        displayStudents(getFilteredStudents());
        formMessage.textContent = "Student removed.";
    }
});

// filter() searches by student name or course.
const getFilteredStudents = () => {
    const searchText = searchInput.value.trim().toLowerCase();
    return students.filter(({ name, course }) =>
        name.toLowerCase().includes(searchText) ||
        course.toLowerCase().includes(searchText)
    );
};

searchInput.addEventListener("input", () => {
    const filteredRecords = getFilteredStudents();
    displayStudents(filteredRecords);
    searchMessage.textContent = searchInput.value.trim() && filteredRecords.length === 0
        ? "No records match your search."
        : "";
});

// Destructuring and rest parameter example.
const showRecordDetails = (first, ...otherDetails) => {
    console.log("First detail:", first);
    console.log("Other details:", otherDetails);
};
const sampleRecord = { name: "Sample", course: "JavaScript" };
const { name: sampleName, course: sampleCourse } = sampleRecord;
showRecordDetails(sampleName, sampleCourse);

// Fetch API returns a Promise. async/await handles the asynchronous response.
const fetchSampleData = async () => {
    const buttonLabel = loadApiButton.querySelector(".button-label");
    loadApiButton.disabled = true;
    buttonLabel.textContent = "Loading...";
    apiStatus.textContent = "Waiting for the API response...";
    apiResult.hidden = true;

    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts/1");
        if (!response.ok) throw new Error(`Request failed: ${response.status}`);

        const post = await response.json();
        const { title, body } = post; // Object destructuring.

        apiResult.innerHTML = `<h3>${escapeHTML(title)}</h3><p>${escapeHTML(body)}</p>`;
        apiResult.hidden = false;
        apiStatus.textContent = "Response received successfully.";
    } catch (error) {
        apiStatus.textContent = "The request could not be completed. Check the internet connection and try again.";
        console.error("API error:", error);
    } finally {
        loadApiButton.disabled = false;
        buttonLabel.textContent = "Fetch sample data";
    }
};

loadApiButton.addEventListener("click", fetchSampleData);
displayStudents(students);
