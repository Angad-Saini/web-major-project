// REFERENCES FROM HTML

const attendanceTable = document.getElementById("attendanceTable");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const classAverage = document.getElementById("classAverage");


// VARIABLES

let studentArray = [];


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
                percentage: student.held === 0
                    ? 0
                    : (student.attended / student.held) * 100
            };
        });

        updateAttendance();

    } catch (error) {
        console.log("Error: " + error);
        classAverage.textContent = "Unable to load attendance data.";
    }
}

loadAttendance();


// DISPLAYING ATTENDANCE

function displayAttendance(students = studentArray) {

    attendanceTable.innerHTML = "";

    if (students.length === 0) {
        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.colSpan = 5;
        cell.textContent = "No records found";

        row.appendChild(cell);
        attendanceTable.appendChild(row);

        return;
    }

    students.forEach((student) => {

        const row = document.createElement("tr");

        const roll = document.createElement("td");
        roll.textContent = student.roll;

        const name = document.createElement("td");
        name.textContent = student.name;

        // Highlight students below 75%
        if (student.percentage < 75) {
            name.classList.add("low-attendance-name");
        }

        // CLASSES HELD INPUT
        const held = document.createElement("td");

        const heldInput = document.createElement("input");
        heldInput.type = "number";
        heldInput.min = "0";
        heldInput.step = "1";
        heldInput.value = student.held;
        heldInput.classList.add("attendance-input");

        heldInput.addEventListener("change", () => {

            student.held = Math.max(0, parseInt(heldInput.value) || 0);

            // Attended classes cannot exceed classes held
            if (student.attended > student.held) {
                student.attended = student.held;
            }

            updatePercentage(student);
            updateAttendance();
        });

        held.appendChild(heldInput);


        // CLASSES ATTENDED INPUT
        const attended = document.createElement("td");

        const attendedInput = document.createElement("input");
        attendedInput.type = "number";
        attendedInput.min = "0";
        attendedInput.max = student.held;
        attendedInput.step = "1";
        attendedInput.value = student.attended;
        attendedInput.classList.add("attendance-input");

        attendedInput.addEventListener("change", () => {

            student.attended = Math.max(
                0,
                Math.min(student.held, parseInt(attendedInput.value) || 0)
            );

            updatePercentage(student);
            updateAttendance();
        });

        attended.appendChild(attendedInput);


        // ATTENDANCE PERCENTAGE
        const percentage = document.createElement("td");
        percentage.textContent = student.percentage.toFixed(2) + "%";


        // ADDING CELLS TO ROW
        row.appendChild(roll);
        row.appendChild(name);
        row.appendChild(held);
        row.appendChild(attended);
        row.appendChild(percentage);

        attendanceTable.appendChild(row);
    });
}


// UPDATING PERCENTAGE

function updatePercentage(student) {

    student.percentage = student.held === 0
        ? 0
        : (student.attended / student.held) * 100;
}


// SEARCHING AND FILTERING

function filterAttendance() {

    const value = searchInput.value.toLowerCase();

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

    const average = studentArray.length === 0
        ? 0
        : totalPercentage / studentArray.length;

    classAverage.textContent =
        "Class Average: " + average.toFixed(2) + "%";
}


// UPDATING ATTENDANCE

function updateAttendance() {

    const filteredStudents = filterAttendance();

    const sortedStudents = sortAttendance(filteredStudents);

    displayAttendance(sortedStudents);

    calculateAverage();
}


// SEARCH EVENT LISTENER

searchInput.addEventListener("input", () => {
    updateAttendance();
});


// SORT EVENT LISTENER

sortSelect.addEventListener("change", () => {
    updateAttendance();
});