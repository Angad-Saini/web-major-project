# ATTENDX – Student Attendance Tracker

ATTENDX is a simple student attendance tracker developed as a Web Fundamentals case study project. It shows each student's attendance percentage in a table so that low-attendance students can be found easily. Users can search, sort and mark students present through a clean and responsive interface.

## Features

- Loads student records from a JSON file using `fetch()` with `async/await`.
- Displays all records in a table with a calculated attendance percentage.
- Searches students by name or roll number while typing.
- Shows "No records found" when nothing matches the search.
- Sorts students by attendance percentage (low to high) or by name (A-Z).
- "Present" button adds one to classes held and classes attended and updates the percentage.
- Double-clicking a row (or double-tapping on mobile and tablet) turns the red highlight on or off for students below 75%.
- Shows the class average and how many students are below 75%.
- Shows an error message if the data cannot be loaded.
- Responsive layout for desktop, tablet and mobile screens.

## Technologies Used

- **HTML5** – Structure of the page.
- **CSS3** – Dark theme styling, flexbox layout and media queries.
- **JavaScript** – Fetching data, calculations, search, sort and events.
- **JSON** – Stores student attendance records.

## JavaScript Methods Used

| Method | Used for |
| --- | --- |
| `fetch()` with `async/await` | Loading `attendance.json` |
| `map()` | Adding the percentage to every student |
| `filter()` | Searching students and finding students below 75% |
| `sort()` | Sorting by percentage or name |
| `reduce()` | Calculating the class average |

## Project Structure

```text
ATTENDX/
│
├── index.html
├── style.css
├── script.js
├── attendance.json
├── README.md
│
└── submission/
    ├── report.pdf
    └── screenshot/
```

## How to Run

1. Download or clone this repository.
2. Open the project folder in Visual Studio Code.
3. Start the project using the Live Server extension.
4. Open the provided local URL in your browser.

**Note:** Live Server is required because `fetch()` cannot read a JSON file opened directly from the folder.

## How to Use

- **Search:** type a name or roll number in the search box.
- **Sort:** choose "Attendance: Low to High" or "Name: A-Z" from the dropdown.
- **Mark present:** click the "Present" button in a student's row.
- **Highlight low attendance:** double-click (or double-tap) any row. Do it again to turn the highlight off.

## Data Format

Each record in `attendance.json` has a roll number, name, classes held and classes attended:

```json
{
    "roll": 1,
    "name": "Angad Saini",
    "held": 40,
    "attended": 40
}
```

## Attendance Calculation

**Attendance Percentage = (Classes Attended / Classes Held) × 100**

The percentage is rounded to 2 decimal places. It is calculated by the code and not stored in the JSON file, so it always stays correct when attendance changes.

If classes held is 0, the percentage is shown as 0% (dividing by zero would give `NaN`).

The class average is calculated using `reduce()` by adding all the percentages and dividing by the number of students.

## Important Note

Attendance changes made through the website are temporary. Refreshing the page reloads the original records from `attendance.json`.

## Project Information

- **Project Name:** ATTENDX
- **Project Type:** Web Fundamentals Case Study (Case Study No. 7)
- **Course:** B.Tech Computer Science and Engineering (AI)
- **Academic Institution:** ITM Skills University

---

Developed as part of the Web Fundamentals coursework.