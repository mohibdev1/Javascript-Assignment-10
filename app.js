// Q1
function power(a, b) {
  var result = 1;

  for (var i = 1; i <= b; i++) {
    result = result * a;
  }

  return result;
}
console.log("2 raised to 3 is:", power(2, 3));

// Q2
function isLeapYear(year) {
  if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
    return true;
  } else {
    return false;
  }
}


var year = +prompt("Q2: Enter a year");

if (isLeapYear(year)) {
  console.log(year + " is a Leap Year");
} else {
  console.log(year + " is NOT a Leap Year");
}

// Q3

function calculateS(a, b, c) {
  return (a + b + c) / 2;
}

function calculateArea(a, b, c) {
  var S = calculateS(a, b, c);
  var area = Math.sqrt(S * (S - a) * (S - b) * (S - c));
  return area;
}

var a = +prompt("Q3: Enter side a");
var b = +prompt("Q3: Enter side b");
var c = +prompt("Q3: Enter side c");

console.log("Area of Triangle is:", calculateArea(a, b, c));

// Q4
// Function to calculate average
function calculateAverage(m1, m2, m3) {
  return (m1 + m2 + m3) / 3;
}

// Function to calculate percentage
function calculatePercentage(m1, m2, m3) {
  var total = m1 + m2 + m3;
  return (total / 300) * 100;
}

// Main function
function mainFunction() {
  var m1 = +prompt("Q4: Enter marks of subject 1");
  var m2 = +prompt("Q4: Enter marks of subject 2");
  var m3 = +prompt("Q4: Enter marks of subject 3");

  var avg = calculateAverage(m1, m2, m3);
  var per = calculatePercentage(m1, m2, m3);

  console.log("Average Marks:", avg);
  console.log("Percentage:", per + "%");
}

// function call
mainFunction();

// Q5
function customIndexOf(str, char) {
  for (var i = 0; i < str.length; i++) {
    if (str[i] === char) {
      return i; 
    }
  }
  return -1; 
}


var text = "JavaScript";
var searchChar = "S";

console.log("Index is:", customIndexOf(text, searchChar));

// Q6
function removeVowels(sentence) {
  var result = "";
  var vowels = "aeiouAEIOU";

  for (var i = 0; i < sentence.length; i++) {
    if (vowels.indexOf(sentence[i]) === -1) {
      result += sentence[i];
    }
  }

  return result;
}


var sentence = prompt("Q6: Enter a sentence (max 25 characters)");

// console output
console.log("Without vowels:", removeVowels(sentence));

// Q7
function countTwoVowels(text) {
  var count = 0;
  var i = 0;

  while (i < text.length - 1) {
    var pair = text[i].toLowerCase() + text[i + 1].toLowerCase();

    switch (pair) {
      case "aa":
      case "ae":
      case "ai":
      case "ao":
      case "au":
      case "ea":
      case "ee":
      case "ei":
      case "eo":
      case "eu":
      case "ia":
      case "ie":
      case "ii":
      case "io":
      case "iu":
      case "oa":
      case "oe":
      case "oi":
      case "oo":
      case "ou":
      case "ua":
      case "ue":
      case "ui":
      case "uo":
      case "uu":
        count++;
        break;
    }

    i++;
  }

  return count;
}

var sentence = "Pleases read this application and give me gratuity";


console.log("Two vowels in succession:", countTwoVowels(sentence));


// Q8

function toMeters(km) {
  return km * 1000;
}

function toFeet(km) {
  return km * 3280.84;
}

function toInches(km) {
  return km * 39370.1;
}

function toCentimeters(km) {
  return km * 100000;
}

var distance = +prompt("Q8: Enter distance between two cities (in km)");

console.log("Distance in meters:", toMeters(distance));
console.log("Distance in feet:", toFeet(distance));
console.log("Distance in inches:", toInches(distance));
console.log("Distance in centimeters:", toCentimeters(distance));

// Q9
function calculateOvertime(hoursWorked) {
  var overtimePay = 0;

  if (hoursWorked > 40) {
    var overtimeHours = hoursWorked - 40;
    overtimePay = overtimeHours * 12;
  }

  return overtimePay;
}

var hours = +prompt("Q9: Enter total hours worked");

console.log("Overtime Pay: Rs.", calculateOvertime(hours));

// Q10
var amount = +prompt("Q10: Enter amount to withdraw");

var hundredNotes = Math.floor(amount / 100);
var remaining = amount % 100;

var fiftyNotes = Math.floor(remaining / 50);
remaining = remaining % 50;

var tenNotes = Math.floor(remaining / 10);

console.log("You will have:");
console.log(hundredNotes + " hundred notes");
console.log(fiftyNotes + " fifty notes");
console.log(tenNotes + " ten notes");
 
