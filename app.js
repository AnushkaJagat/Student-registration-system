const form = document.getElementById("studentForm");
const table = document.getElementById("studentTable");

let students = JSON.parse(localStorage.getItem("students")) || [];
let editIndex = null;

// RENDER TABLE //
function renderTable() {
  table.innerHTML = "";

  students.forEach((student, index) => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${student.name}</td>
      <td>${student.id}</td>
      <td>${student.email}</td>
      <td>${student.contact}</td>
      <td>
        <button class="edit" onclick="editStudent(${index})" title = "Edit">
        <i class="fa-regular fa-pen-to-square"></i>
        </button>
        <button class="delete" onclick="deleteStudent(${index})" title = "Delete">
        <i class="fa-solid fa-trash"></i>
        </button>
      </td>
    `;

    table.appendChild(row);
  });

  localStorage.setItem("students", JSON.stringify(students));
}
function renderTable() {
  table.innerHTML = "";

  students.forEach((student, index) => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${student.name}</td>
      <td>${student.id}</td>
      <td>${student.email}</td>
      <td>${student.contact}</td>
      <td>
        <button class="edit" onclick="editStudent(${index})" title = "Edit">
        <i class="fa-regular fa-pen-to-square"></i>
        </button>
        <button class="delete" onclick="deleteStudent(${index})" title = "Delete">
        <i class="fa-solid fa-trash"></i>
        </button>
      </td>
    `;

    table.appendChild(row);
  });

  // Dynamic scrollbar control
  handleScrollbar();

  // Save data permanently
  localStorage.setItem("students", JSON.stringify(students));
}

// VALIDATION //
function validate(name, id, email, contact) {
  if (!name || !id || !email || !contact) return false;
  if (!/^[A-Za-z ]+$/.test(name)) return false;
  if (!/^[0-9]+$/.test(id)) return false;
  if (!/^[0-9]{10,}$/.test(contact)) return false;
  return true;
}

// ADD / UPDATE //
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const id = document.getElementById("studentId").value.trim();
  const email = document.getElementById("email").value.trim();
  const contact = document.getElementById("contact").value.trim();

  if (!validate(name, id, email, contact)) {
    alert("Invalid input!");
    return;
  }

  const student = { name, id, email, contact };

  if (editIndex === null) {
    students.push(student);
  } else {
    students[editIndex] = student;
    editIndex = null;
  }

  form.reset();
  renderTable();
});

// EDIT //
function editStudent(index) {
  const s = students[index];
  document.getElementById("name").value = s.name;
  document.getElementById("studentId").value = s.id;
  document.getElementById("email").value = s.email;
  document.getElementById("contact").value = s.contact;
  editIndex = index;
}

// DELETE //
function deleteStudent(index) {
  students.splice(index, 1);
  renderTable();
}

// INITIAL LOAD //
renderTable();


// SCROLL BAR //
function handleScrollbar() {
  const container = document.getElementById("tableContainer");

  if (students.length > 4) {
    container.style.maxHeight = "250px";
    container.style.overflowY = "auto";
  } else {
    container.style.maxHeight = "none";
    container.style.overflowY = "visible";
  }
}