// Array to store all student objects: { name: string, status: "Not Marked" | "Present" | "Absent" }
let students = [];

// Allow pressing "Enter" inside the input box to add a student
document.getElementById("studentNameInput").addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    addStudent();
  }
});

// Add a new student to the list
function addStudent() {
  const input = document.getElementById("studentNameInput");
  const name = input.value.trim();

  // Prevent adding an empty name
  if (name === "") {
    alert("Please enter a student name.");
    return;
  }

  // Add student with default status "Not Marked"
  students.push({
    name: name,
    status: "Not Marked"
  });

  // Clear the input field and focus it for the next entry
  input.value = "";
  input.focus();

  // Update the webpage
  renderStudents();
}

// Mark a student as Present or Absent
function markAttendance(index, status) {
  students[index].status = status;
  renderStudents();
}

// Remove a student from the list
function removeStudent(index) {
  students.splice(index, 1);
  renderStudents();
}

// Calculate and display total, present, and absent counts
function updateCounts() {
  let present = 0;
  let absent = 0;

  for (let i = 0; i < students.length; i++) {
    if (students[i].status === "Present") {
      present++;
    } else if (students[i].status === "Absent") {
      absent++;
    }
  }

  document.getElementById("totalCount").textContent = students.length;
  document.getElementById("presentCount").textContent = present;
  document.getElementById("absentCount").textContent = absent;
}

// Display the list of students on the page
function renderStudents() {
  const list = document.getElementById("studentList");
  const emptyMessage = document.getElementById("emptyMessage");

  // Clear the existing list before re-drawing
  list.innerHTML = "";

  // Show or hide the "No students added yet." message
  if (students.length === 0) {
    emptyMessage.style.display = "block";
  } else {
    emptyMessage.style.display = "none";
  }

  // Create a list item for each student
  for (let i = 0; i < students.length; i++) {
    const student = students[i];

    const li = document.createElement("li");
    li.className = "student-item";

    // Left side: Student name and current status badge
    const infoDiv = document.createElement("div");
    infoDiv.className = "student-info";

    const nameSpan = document.createElement("span");
    nameSpan.className = "student-name";
    nameSpan.textContent = student.name;

    const statusSpan = document.createElement("span");
    statusSpan.className = "status-badge";
    if (student.status === "Present") {
      statusSpan.classList.add("present");
    } else if (student.status === "Absent") {
      statusSpan.classList.add("absent");
    }
    statusSpan.textContent = student.status;

    infoDiv.appendChild(nameSpan);
    infoDiv.appendChild(statusSpan);

    // Right side: Present, Absent, and Remove buttons
    const actionsDiv = document.createElement("div");
    actionsDiv.className = "actions";

    const presentBtn = document.createElement("button");
    presentBtn.className = "btn-present";
    presentBtn.textContent = "Present";
    presentBtn.onclick = function () {
      markAttendance(i, "Present");
    };

    const absentBtn = document.createElement("button");
    absentBtn.className = "btn-absent";
    absentBtn.textContent = "Absent";
    absentBtn.onclick = function () {
      markAttendance(i, "Absent");
    };

    const removeBtn = document.createElement("button");
    removeBtn.className = "btn-remove";
    removeBtn.textContent = "Remove";
    removeBtn.onclick = function () {
      removeStudent(i);
    };

    actionsDiv.appendChild(presentBtn);
    actionsDiv.appendChild(absentBtn);
    actionsDiv.appendChild(removeBtn);

    li.appendChild(infoDiv);
    li.appendChild(actionsDiv);
    list.appendChild(li);
  }

  // Recalculate totals whenever the list updates
  updateCounts();
}