const fs = require("fs");
const Employee = require("./employee");

const DATA_FILE = "employees.json";

let employees = [];

/* ---------- Load Data ---------- */
function loadEmployees() {
  if (fs.existsSync(DATA_FILE)) {
    const data = fs.readFileSync(DATA_FILE);
    employees = JSON.parse(data);
  }
}

/* ---------- Save Data ---------- */
function saveEmployees() {
  fs.writeFileSync(DATA_FILE, JSON.stringify(employees, null, 2));
}

/* ---------- Create ---------- */
function addEmployee(id, name, department, salary) {
  const existing = employees.find(emp => emp.id === id);
  if (existing) {
    console.log("Employee ID already exists.");
    return;
  }

  const newEmployee = new Employee(id, name, department, salary);
  employees.push(newEmployee);
  saveEmployees();
  console.log("Employee added successfully.");
}

/* ---------- Read ---------- */
function viewEmployees() {
  if (employees.length === 0) {
    console.log("No employees found.");
    return;
  }
  console.table(employees);
}

/* ---------- Update ---------- */
function updateEmployee(id, name, department, salary) {
  const emp = employees.find(emp => emp.id === id);
  if (!emp) {
    console.log("Employee not found.");
    return;
  }

  emp.name = name;
  emp.department = department;
  emp.salary = salary;

  saveEmployees();
  console.log("Employee updated successfully.");
}

/* ---------- Delete ---------- */
function deleteEmployee(id) {
  const index = employees.findIndex(emp => emp.id === id);
  if (index === -1) {
    console.log("Employee not found.");
    return;
  }

  employees.splice(index, 1);
  saveEmployees();
  console.log("Employee deleted successfully.");
}

module.exports = {
  loadEmployees,
  addEmployee,
  viewEmployees,
  updateEmployee,
  deleteEmployee
};