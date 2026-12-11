# ATTENDX – Student Attendance Tracker

ATTENDX is a simple student attendance management system developed as a Web Fundamentals mini project. It allows users to view, search, sort, and update student attendance records through a clean and responsive interface.

## Features

- Displays student attendance records in a table.
- Loads student data from a JSON file using JavaScript.
- Calculates attendance percentages automatically.
- Allows editing of classes held and classes attended.
- Searches students by name or roll number.
- Sorts students by attendance percentage and name.
- Calculates the overall class attendance average.
- Highlights students whose attendance is below 75%.
- Responsive layout for desktop and mobile screens.

## Technologies Used

- **HTML5** – Structure of the website.
- **CSS3** – Styling and responsive layout.
- **JavaScript** – Application functionality and calculations.
- **JSON** – Stores student attendance records.

## Project Structure

```text
ATTENDX/
│
├── index.html
├── style.css
├── script.js
├── attendance.json
│
└── submission/
    ├── Project Report.pdf
    └── Screenshots/
```

## How to Run

1. Download or clone this repository.
2. Open the project folder in Visual Studio Code.
3. Start the project using the Live Server extension.
4. Open the provided local URL in your browser.

**Note:** Live Server is recommended because the project loads student records using `fetch()`.

## Attendance Calculation

Attendance percentage is calculated using the following formula:

**Attendance Percentage = (Classes Attended / Classes Held) × 100**

The overall class average is calculated using JavaScript's `reduce()` method.

## Important Note

Attendance changes made through the website are currently temporary. Refreshing the page reloads the original records from `attendance.json`.

## Project Information

- **Project Name:** ATTENDX
- **Project Type:** Web Fundamentals Mini Project
- **Course:** B.Tech Computer Science and Engineering (AI)
- **Academic Institution:** ITM Skills University

---

Developed as part of the Web Fundamentals coursework.