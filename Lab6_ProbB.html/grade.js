/*
ERRORS FOUND IN THE ORIGINAL GIVEN CODE

1. grade.html, Line 9: onsubmit did not return false, so the form could reload
   and the result disappeared. Fixed with onsubmit="return checkMark();".
2. grade.html, Line 19: The JavaScript filename is grades.js, but the required
   file is grade.js. Fixed the script src to grade.js.
3. grade.html, Head section: The external style.css file was not linked.
   Added the stylesheet link.
4. grade.js, Line 5: name = "" uses assignment instead of comparison.
   Changed it to name.trim() === "".
5. grade.js, Line 9: isNan() has incorrect capitalisation.
   Changed it to isNaN().
6. grade.js, Line 13: parseInt() could accept partial numeric text.
   Replaced it with Number() and checked the numeric value.
7. grade.js, Line 14: mark < 0 && mark > 100 can never be true.
   Changed && to ||.
8. grade.js, Line 28: getElementByID() has incorrect capitalisation.
   Changed it to getElementById().
9. grade.js, Line 30: style.colour is incorrect in JavaScript.
   Changed it to style.color.
10. grade.js, Line 34 / grade.html, Line 17: showTable and showtable did
    not use the same function name. Both now use showTable().
11. grade.js, Line 38: The loop started at 1 and skipped grade A.
    Changed the starting value to 0.
12. grade.js, Line 42: innerHtml has incorrect capitalisation.
    Changed it to innerHTML.
*/

// Check the form, validate the input and display the student's grade.
function checkMark() {
    const name = document.forms["gradeForm"]["name"].value.trim();
    const markInput = document.forms["gradeForm"]["mark"].value.trim();

    // Validate an empty name.
    if (name === "") {
        alert("Name must be filled out.");
        return false;
    }

    // Validate an empty mark.
    if (markInput === "") {
        alert("Mark field cannot be empty.");
        return false;
    }

    // Validate non-numeric input.
    if (isNaN(markInput)) {
        alert("Please enter a valid numeric value.");
        return false;
    }

    const mark = Number(markInput);

    // Validate that the mark is between 0 and 100.
    if (mark < 0 || mark > 100) {
        alert("Mark must be between 0 and 100.");
        return false;
    }

    // Determine the grade using if...else statements.
    let grade;
    if (mark >= 80) {
        grade = "A";
    } else if (mark >= 65) {
        grade = "B";
    } else if (mark >= 50) {
        grade = "C";
    } else {
        grade = "F";
    }

    // Display the result and set its colour based on the grade.
    const resultElement = document.getElementById("result");
    resultElement.innerHTML = name + " got grade " + grade;

    if (grade === "A" || grade === "B") {
        resultElement.style.color = "green";
    } else if (grade === "C") {
        resultElement.style.color = "orange";
    } else {
        resultElement.style.color = "red";
    }

    // Display the date and time when the grade was checked.
    document.getElementById("checkedTime").innerHTML =
        "Checked on: " + new Date();

    // Prevent the form from reloading and removing the result.
    return false;
}

// Put a random whole-number mark from 0 to 100 into the mark field.
function generateRandomMark() {
    const randomMark = Math.floor(Math.random() * 101);
    document.getElementById("mark").value = randomMark;
}

// Display all four grades and their mark ranges using a for loop.
function showTable() {
    const grades = ["A", "B", "C", "F"];
    const ranges = ["80-100", "65-79", "50-64", "0-49"];
    let tableHTML = "<table><thead><tr><th>Grade</th><th>Mark range</th></tr></thead><tbody>";

    for (let i = 0; i < grades.length; i++) {
        tableHTML += "<tr><td>" + grades[i] + "</td><td>" +
            ranges[i] + "</td></tr>";
    }

    tableHTML += "</tbody></table>";
    document.getElementById("tableContainer").innerHTML = tableHTML;
}
