
let employees = JSON.parse(
  localStorage.getItem("employees") || "[]"
);

const form = document.getElementById("employeeForm");
const employeeList = document.getElementById("employeeList");

function saveEmployees() {
  localStorage.setItem("employees", JSON.stringify(employees));
}

function displayEmployees() {
  employeeList.innerHTML = "";

  employees.forEach((employee) => {
    const row = document.createElement("tr");

    [employee.name, employee.email,
      employee.department, employee.salary]
      .forEach((value) => {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.appendChild(cell);
      });

    const actions = document.createElement("td");

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.addEventListener("click", () => editEmployee(employee.id));

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";
    deleteBtn.addEventListener("click", () => deleteEmployee(employee.id));

    actions.append(editBtn, deleteBtn);
    row.appendChild(actions);
    employeeList.appendChild(row);
  });

  document.getElementById("employeeCount").textContent =
    `Total Employees: ${employees.length}`;

  document.getElementById("emptyMessage").hidden =
    employees.length > 0;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const id = document.getElementById("employeeId").value;

  const employee = {
    id: id || crypto.randomUUID(),
    name: document.getElementById("name").value.trim(),
    email: document.getElementById("email").value.trim(),
    department: document.getElementById("department").value.trim(),
    salary: Number(document.getElementById("salary").value)
  };

  if (!employee.name || !employee.email ||
      !employee.department || employee.salary <= 0) {
    alert("Please enter valid employee details.");
    return;
  }

  if (id) {
    employees = employees.map((item) =>
      item.id === id ? employee : item
    );
  } else {
    employees.push(employee);
  }

  saveEmployees();
  displayEmployees();
  resetForm();
});

function editEmployee(id) {
  const employee = employees.find((item) => item.id === id);

  if (!employee) return;

  document.getElementById("employeeId").value = employee.id;
  document.getElementById("name").value = employee.name;
  document.getElementById("email").value = employee.email;
  document.getElementById("department").value = employee.department;
  document.getElementById("salary").value = employee.salary;

  document.getElementById("formTitle").textContent = "Update Employee";
  document.getElementById("submitBtn").textContent = "Update Employee";
  document.getElementById("cancelBtn").hidden = false;
}

function deleteEmployee(id) {
  if (!confirm("Are you sure you want to delete this employee?")) {
    return;
  }

  employees = employees.filter((item) => item.id !== id);

  saveEmployees();
  displayEmployees();
  resetForm();
}

function resetForm() {
  form.reset();
  document.getElementById("employeeId").value = "";
  document.getElementById("formTitle").textContent = "Add Employee";
  document.getElementById("submitBtn").textContent = "Add Employee";
  document.getElementById("cancelBtn").hidden = true;
}

document.getElementById("cancelBtn").addEventListener(
  "click", resetForm
);

displayEmployees();