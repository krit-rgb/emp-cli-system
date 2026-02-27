const readline = require("readline");
const manager = require("./manager");

manager.loadEmployees();

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function showMenu() {
  console.log("\n--- Employee Management System ---");
  console.log("1. Add Employee");
  console.log("2. View Employees");
  console.log("3. Update Employee");
  console.log("4. Delete Employee");
  console.log("5. Exit");

  rl.question("Choose an option: ", handleMenu);
}

function handleMenu(choice) {
  switch (choice) {
    case "1":
      addEmployeePrompt();
      break;
    case "2":
      manager.viewEmployees();
      showMenu();
      break;
    case "3":
      updateEmployeePrompt();
      break;
    case "4":
      deleteEmployeePrompt();
      break;
    case "5":
      rl.close();
      break;
    default:
      console.log("Invalid choice.");
      showMenu();
  }
}

/* -------- Prompts -------- */

function addEmployeePrompt() {
  rl.question("Enter ID: ", id => {
    rl.question("Enter Name: ", name => {
      rl.question("Enter Department: ", dept => {
        rl.question("Enter Salary: ", salary => {

          if (isNaN(salary)) {
            console.log("Salary must be numeric.");
            showMenu();
            return;
          }

          manager.addEmployee(id, name, dept, Number(salary));
          showMenu();
        });
      });
    });
  });
}

function updateEmployeePrompt() {
  rl.question("Enter ID to update: ", id => {
    rl.question("Enter New Name: ", name => {
      rl.question("Enter New Department: ", dept => {
        rl.question("Enter New Salary: ", salary => {

          if (isNaN(salary)) {
            console.log("Salary must be numeric.");
            showMenu();
            return;
          }

          manager.updateEmployee(id, name, dept, Number(salary));
          showMenu();
        });
      });
    });
  });
}

function deleteEmployeePrompt() {
  rl.question("Enter ID to delete: ", id => {
    manager.deleteEmployee(id);
    showMenu();
  });
}

showMenu();