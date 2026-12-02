
const form = document.getElementById("marksForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("studentName").value;

    const tamil = Number(document.getElementById("tamil").value);
    const english = Number(document.getElementById("english").value);
    const maths = Number(document.getElementById("maths").value);
    const science = Number(document.getElementById("science").value);
    const computer = Number(document.getElementById("computer").value);

    const marks = [tamil, english, maths, science, computer];

    if (marks.some(mark => mark < 0 || mark > 100)) {
        alert("Please enter marks between 0 and 100");
        return;
    }

    const total = marks.reduce((sum, mark) => sum + mark, 0);

    const average = total / marks.length;

    let result;
    let grade;

    if (marks.some(mark => mark < 35)) {
        result = "FAIL";
        grade = "F";
    } else {
        result = "PASS";

        if (average >= 90) {
            grade = "A";
        } else if (average >= 75) {
            grade = "B";
        } else if (average >= 50) {
            grade = "C";
        } else {
            grade = "D";
        }
    }

    document.getElementById("nameResult").textContent =
        "Student Name: " + name;

    document.getElementById("totalResult").textContent =
        "Total Marks: " + total;

    document.getElementById("averageResult").textContent =
        "Average: " + average.toFixed(2);

    document.getElementById("statusResult").textContent =
        "Result: " + result;

    document.getElementById("gradeResult").textContent =
        "Grade: " + grade;

    document.getElementById("result").style.display = "block";
});
