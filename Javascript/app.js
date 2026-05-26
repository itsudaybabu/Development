"use strict";

/*
========================================
DAY 1 - JAVASCRIPT FUNDAMENTALS
========================================
Topics:
1. Variables
2. Data Types
3. Basic Logic Building
4. Objects
========================================
*/


// ------------------------------------
// Question 1: Print Hello World
// ------------------------------------

console.log("Hello World!");



// ------------------------------------
// Question 2: Declare variables of
// different data types and print them
// ------------------------------------

let name = "Nani";
let age = 21;
let isStudent = true;
let salary = null;
let city;

console.log(name);
console.log(age);
console.log(isStudent);
console.log(salary);
console.log(city);



// ------------------------------------
// Question 3: Swap Two Numbers
// ------------------------------------
// Input:
// a = 1
// b = 2
//
// Output:
// a = 2
// b = 1
// ------------------------------------

let a = 1;
let b = 2;

let temp = a;
a = b;
b = temp;

console.log("After swapping:");
console.log("a =", a);
console.log("b =", b);



// ------------------------------------
// Question 4: Check Even or Odd
// ------------------------------------
// Input: 10
// Output: Even
// ------------------------------------

let num = 10;

if (num % 2 === 0) {
    console.log(num + " is Even");
} else {
    console.log(num + " is Odd");
}



// ------------------------------------
// Question 5: Find Largest
// Among Three Numbers
// ------------------------------------
// Input:
// a = 50
// b = 100
// c = 150
//
// Output:
// 150 is greatest
// ------------------------------------

let x = 50;
let y = 100;
let z = 150;

if (x > y && x > z) {
    console.log(x + " is greatest");
}
else if (y > x && y > z) {
    console.log(y + " is greatest");
}
else {
    console.log(z + " is greatest");
}



// ------------------------------------
// Question 6:
// Celsius to Fahrenheit Converter
// ------------------------------------
// Formula:
// F = (C * 9/5) + 32
// ------------------------------------

let celsius = 25;

let fahrenheit = (celsius * 9 / 5) + 32;

console.log(celsius + "°C =", fahrenheit + "°F");



// ------------------------------------
// Question 7:
// Student Object
// ------------------------------------
// Create an object and
// print all properties
// ------------------------------------

const student = {
    name: "YourName",
    age: 21,
    branch: "CSE"
};

console.log(student.name);
console.log(student.age);
console.log(student.branch);





for (let key in student) {
    console.log(key + " : " + student[key]);
}