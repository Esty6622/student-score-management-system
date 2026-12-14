// 1. Array of students
let students = [
  {
    name: "Ada",
    score: 85,
    department: "Computer Science"
  },
  {
    name: "John",
    score: 45,
    department: "Software Engineering"
  },
  {
    name: "Chioma",
    score: 72,
    department: "Information Technology"
  },
  {
    name: "Tunde",
    score: 38,
    department: "Computer Science"
  },
  {
    name: "Fatima",
    score: 91,
    department: "Cyber Security"
  }
];

// Add a new student using push()
students.push({
  name: "Emeka",
  score: 50,
  department: "Software Engineering"
});

// 2. Function to check if a student passed or failed
function getResult(score) {
  if (score >= 50) {
    return "Passed";
  } else {
    return "Failed";
  }
}

// 4. Function to calculate the average score
function calculateAverage(studentList) {
  let total = 0;

  for (let i = 0; i < studentList.length; i++) {
    total = total + studentList[i].score;
  }

  return total / studentList.length;
}

// 4. Function to display the details of one student
function displayStudent(student) {
  console.log("Name: " + student.name);
  console.log("Score: " + student.score);
  console.log("Department: " + student.department);
  console.log("Result: " + getResult(student.score));
  console.log("");
}

// 3. Display all students using a for loop
console.log("===== ALL STUDENTS =====");
for (let i = 0; i < students.length; i++) {
  displayStudent(students[i]);
}

// 5. Use filter() to get students who passed
let passedStudents = students.filter(function (student) {
  return student.score >= 50;
});

console.log("===== STUDENTS WHO PASSED =====");
for (let i = 0; i < passedStudents.length; i++) {
  console.log(passedStudents[i].name + " - " + passedStudents[i].score);
}

// Use filter() to get students who failed
let failedStudents = students.filter(function (student) {
  return student.score < 50;
});

console.log("===== STUDENTS WHO FAILED =====");
for (let i = 0; i < failedStudents.length; i++) {
  console.log(failedStudents[i].name + " - " + failedStudents[i].score);
}

// Display the average score
let average = calculateAverage(students);
console.log("===== CLASS AVERAGE =====");
console.log("The average score of the class is " + average.toFixed(2));

// 5. Use map() to get only the students' names
let studentNames = students.map(function (student) {
  return student.name;
});

console.log("===== STUDENT NAMES =====");
console.log(studentNames);