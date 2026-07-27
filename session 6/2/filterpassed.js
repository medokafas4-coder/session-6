const students = require("../data/students");
const calculateAverage = require("./calculateaverage");

function filterPassed() {
  console.log("Passed Students:");

  students.forEach(student => {
    let average = calculateAverage(student.grades);

    if (average >= 60) {
      console.log(student.name + " - " + average);
    }
  });
}

module.exports = filterPassed;