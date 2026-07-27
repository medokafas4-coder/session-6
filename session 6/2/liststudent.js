const students = require("../data/students");
const calculateAverage = require("./calculateaverage");

function listStudents() {
  console.log("Students:");

  students.forEach(student => {
    let average = calculateAverage(student.grades);

    console.log(student.name + " - Average: " + average);
  });
}

module.exports = listStudents;