// REFERENCES FROM HTML

const attendanceTable = document.getElementById("attendanceTable");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const classAverage = document.getElementById("classAverage");
const lowCount = document.getElementById("lowCount");


// VARIABLES

let studentArray = [];
let highlightLow = false; // becomes true when a row is double clicked
let lastTap = 0;          // time of the last tap (for double tap on phones)


// CALCULATING PERCENTAGE

function getPercentage(student) {

    // if classes held is 0 we cant divide by it, so percentage is 0
    if (student.held === 0) {
        return 0;
    }

    const percent = (student.attended / student.held) * 100;

    // round to 2 decimal places
    return Math.round(percent * 100) / 100;
}


// FETCHING DATA FROM JSON

async function loadAttendance() {
    try {
        const response = await fetch("attendance.json");

        if (!response.ok) {
            throw new Error("Unable to fetch attendance data");
        }

        studentArray = await response.json();

        // Calculating percentage using map()
        studentArray = studentArray.map((student) => {
            return {
                ...student,
                percentage: getPercentage(student)
            };
        });

        updateAttendance();

    } catch (error) {
        console.log("Error: " + error);
        classAverage.textContent = "Class Average: --";
        showMessage("Unable to load attendance data.");
    }
}

loadAttendance();


// SHOWING A MESSAGE IN THE TABLE

function showMessage(text) {

    attendanceTable.innerHTML = "";

    const row = document.createElement("tr");
    const cell = document.createElement("td");

    cell.colSpan = 6;
    cell.classList.add("message");
    cell.textContent = text;

    row.appendChild(cell);
    attendanceTable.appendChild(row);
}


// DISPLAYING ATTENDANCE

function displayAttendance(students) {

    attendanceTable.innerHTML = "";

    if (students.length === 0) {
        showMessage("No records found");
        return;
    }

    students.forEach((student) => {

        const row = document.createElement("tr");

        // Highlight students below 75% (only after double click)
        if (highlightLow === true && student.percentage < 75) {
            row.classList.add("warning");
        }

        const roll = document.createElement("td");
        roll.textContent = student.roll;

        const name = document.createElement("td");
        name.textContent = student.name;

        const held = document.createElement("td");
        held.textContent = student.held;

        const attended = document.createElement("td");
        attended.textContent = student.attended;

        const percentage = document.createElement("td");
        percentage.textContent = student.percentage.toFixed(2) + "%";


        // PRESENT BUTTON
        const action = document.createElement("td");
        const presentButton = document.createElement("button");
        presentButton.textContent = "Present";
        presentButton.classList.add("present-btn");

        // Click event - adds 1 to held and attended
        presentButton.addEventListener("click", () => {
            student.held = student.held + 1;
            student.attended = student.attended + 1;
            student.percentage = getPercentage(student);

            updateAttendance();
        });

        action.appendChild(presentButton);


        // Double click event - turns red highlight on or off
        row.addEventListener("dblclick", (event) => {

            // dont do anything if the Present button was double clicked
            if (event.target.tagName === "BUTTON") {
                return;
            }

            highlightLow = !highlightLow;
            updateAttendance();
        });


        // Double tap (phones and tablets dont always fire dblclick)
        row.addEventListener("touchend", (event) => {

            if (event.target.tagName === "BUTTON") {
                return;
            }

            const now = Date.now();

            // two taps within 300ms = double tap
            if (now - lastTap < 300) {
                event.preventDefault(); // stops dblclick firing as well
                highlightLow = !highlightLow;
                updateAttendance();
            }

            lastTap = now;
        });


        // ADDING CELLS TO ROW
        row.appendChild(roll);
        row.appendChild(name);
        row.appendChild(held);
        row.appendChild(attended);
        row.appendChild(percentage);
        row.appendChild(action);

        attendanceTable.appendChild(row);
    });
}


// SEARCHING AND FILTERING

function filterAttendance() {

    const value = searchInput.value.trim().toLowerCase();

    const filteredStudents = studentArray.filter((student) => {

        return student.name.toLowerCase().includes(value) ||
            String(student.roll).includes(value);

    });

    return filteredStudents;
}


// SORTING STUDENT RECORDS

function sortAttendance(students) {

    const copyArray = [...students];

    const value = sortSelect.value;

    copyArray.sort((a, b) => {

        if (value === "percentage") {
            return a.percentage - b.percentage;
        }

        else if (value === "name") {
            return a.name.localeCompare(b.name);
        }

        return 0;
    });

    return copyArray;
}


// CALCULATING CLASS AVERAGE

function calculateAverage() {

    const totalPercentage = studentArray.reduce((total, student) => {
        return total + student.percentage;
    }, 0);

    let average = 0;

    if (studentArray.length > 0) {
        average = totalPercentage / studentArray.length;
    }

    classAverage.textContent =
        "Class Average: " + average.toFixed(2) + "%";
}


// COUNTING LOW ATTENDANCE STUDENTS

function countLowAttendance() {

    // filter() to find students below 75%
    const lowStudents = studentArray.filter((student) => {
        return student.percentage < 75;
    });

    lowCount.textContent = "Below 75%: " + lowStudents.length + " students";
}


// UPDATING ATTENDANCE

function updateAttendance() {

    const filteredStudents = filterAttendance();

    const sortedStudents = sortAttendance(filteredStudents);

    displayAttendance(sortedStudents);

    calculateAverage();

    countLowAttendance();
}


// SEARCH EVENT LISTENER

searchInput.addEventListener("input", () => {
    updateAttendance();
});


// SORT EVENT LISTENER

sortSelect.addEventListener("change", () => {
    updateAttendance();
});