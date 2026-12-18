
// grade.js - grade for a score from 0 to 100

const score = 34;
let grade;

if (score >= 91) {
    grade = "A";
} else if (score >= 81) {
    grade = "B";
} else if (score >= 71) {
    grade = "C";
} else if (score >= 61) {
    grade = "D";
} else if (score >= 51) {
    grade = "E";
} else {
    grade = "F";
}

const result = score >= 51 ? "passed" : "not passed";

let message;

switch (grade) {
    case "A":
        message = "Excellent work!";
        break;

    case "B":
        message = "Very good job!";
        break;

    case "C":
        message = "Good work!";
        break;

    case "D":
        message = "You can do better!";
        break;

    case "E":
        message = "You passed, keep practicing!";
        break;

    case "F":
        message = "You need to try again!";
        break;

    default:
        message = "Unknown grade.";
}

console.log("Student score:", score);
console.log("Grade:", grade);
console.log("Result:", result);
console.log("Message:", message);
