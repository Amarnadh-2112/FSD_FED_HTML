
const enrollments = [
    {
        studentName: "Arun",
        rollNumber: "101",
        courseName: "JavaScript",
        department: "CSE",
        status: "Enrolled"
    },
    {
        studentName: "Priya",
        rollNumber: "102",
        courseName: "React JS",
        department: "CSE",
        status: "Enrolled"
    },
    {
        studentName: "Kumar",
        rollNumber: "103",
        courseName: "JavaScript",
        department: "CSE",
        status: "Pending"
    },
    {
        studentName: "Divya",
        rollNumber: "104",
        courseName: "Python",
        department: "IT",
        status: "Enrolled"
    },
    {
        studentName: "Ravi",
        rollNumber: "105",
        courseName: "Python",
        department: "IT",
        status: "Enrolled"
    }
];

// filter() - Select students by department
function displayStudents() {

    let dept = document.getElementById("department").value;

    let filtered = enrollments.filter(student =>
        dept === "All" || student.department === dept
    );

    // Display student records
    document.getElementById("studentList").innerHTML =
        filtered.map(student =>
            `<div class="student">
                Name: ${student.studentName}<br>
                Roll Number: ${student.rollNumber}<br>
                Course: ${student.courseName}<br>
                Department: ${student.department}<br>
                Status: ${student.status}
            </div>`
        ).join("");

    // map() - Get JavaScript student names
    let jsStudents = enrollments
        .filter(student => student.courseName === "JavaScript")
        .map(student => student.studentName);

    document.getElementById("courseStudents").innerHTML =
        jsStudents.join(", ");

    // reduce() - Count enrolled JavaScript students
    let total = enrollments.reduce((count, student) => {
        if (student.courseName === "JavaScript" &&
            student.status === "Enrolled") {
            return count + 1;
        }
        return count;
    }, 0);

    document.getElementById("totalCount").innerHTML = total;
}

// Initial display
displayStudents();
