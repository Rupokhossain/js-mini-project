// Step 1: Create student mark Map
const studentsMarks = new Map();
studentsMarks.set("Rahim", { math: 85, science: 90 });
studentsMarks.set("Karim", { math: 78, english: 88 });
studentsMarks.set("Rifat", { science: 92, english: 95 });
 // Step 2: Create empty Set for unique subjects
const allSubjects = new Set();
// Step 3: Display data in the table
const tbody = document.querySelector("#student-table tbody");
for(let [name, marks] of studentsMarks) {
    for(let subject in marks) {
        const row = document.createElement("tr");

        const nameCell = document.createElement("td");
        nameCell.textContent = name;

        const subjectCell = document.createElement("td");
        subjectCell.textContent = subject;

        const markCell  = document.createElement("td");
        markCell.textContent = marks[subject];


        row.appendChild(nameCell);
        row.appendChild(subjectCell);
        row.appendChild(markCell);
        tbody.appendChild(row);

        allSubjects.add(subject);
    }
}
// Step 4: Show all unique subjects
const subjectList = document.getElementById("unique-subjects");

for(let subject of allSubjects) {
    const li = document.createElement("li");
    li.textContent = subject;
    subjectList.appendChild(li);
}