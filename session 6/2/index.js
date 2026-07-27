const addStudent = require("./modules/addStudent");
const listStudents = require("./modules/listStudents");
const filterPassed = require("./modules/filterPassed");

addStudent("Ali", [80, 70, 90]);
addStudent("Sara", [50, 55, 40]);
addStudent("Omar", [90, 85, 95]);

listStudents();

filterPassed();