// 1
let age = 27;
if (age > 18) {
  console.log("You are an adult");
}

// 2
let score = 45;
if (score <= 50) {
  console.log("You failed the test");
}

// 3
let name = "John";
if (name === "John") {
  console.log("Hello, John");
}

// 4
let day = "Monday";
if (day !== "Saturday" && day !== "Sunday") {
  console.log("It's a weekday");
}

// 5
let num =4;
if (num % 2===0) {
  console.log("The number is even");
}

// 6
let char = "a";
if ((char >= "A" && char <= "Z") || (char >= "a" && char <= "z")) {
  console.log("It's a letter");
}

// 7
let list = [1, 2, 3];
if (Array.isArray(list)) {
  console.log("It's an array");
}

// 8
let x = 5;
if (x > 0) {
  console.log("x is a positive number");
}

// 9
let y = -5;
if (y < 0) {
  console.log("y is a negative number");
}

// 10
let z = 9;
if (z % 3 === 0) {
  console.log("z is a multiple of 3");
}

// 11
let GPA = "A";
switch (GPA.toLowerCase()) {
  case "a":
    console.log("Excellent");
    break;
  case "b":
    console.log("Very Good");
    break;
  case "c":
    console.log("Good");
    break;
  case "f":
    console.log("Failed");
    break;
  default:
    console.log("Invalid GPA");
}

// 12
let month = "January";
if (["December", "January", "February"].includes(month)) {
  console.log(month+" is a Winter month");
} else if (["March", "April", "May"].includes(month)) {
  console.log(month+" is a Spring month");
} else if (["June", "July", "August"].includes(month)) {
  console.log(month+" is a Summer month");
} else if (["September", "October", "November"].includes(month)) {
  console.log(month+" is an Autumn month");
} else {
  console.log("Invalid month");
}

// 13
let password = "myPassword123";
if (password.length >= 8) {
  console.log("Your password is strong");
}

// 14
let email = "admin@admin.com";
let passwordInput = "12345Admin";
let correctEmail = "admin@admin.com";
let correctPassword = "12345Admin";

if (email !== correctEmail) {
  console.log("Incorrect email");
} else if (passwordInput !== correctPassword) {
  console.log("Incorrect password");
} else {
  console.log("Welcome");
}

// 15
function isNumber(value) {
  if (!isNaN(value)) {
    console.log(value+" is a valid number");
  } else {
    console.log(value+" is not a number");
  }
}

isNumber(11);
isNumber("19");
isNumber("xyz");
isNumber("17.5");
isNumber("21F");
