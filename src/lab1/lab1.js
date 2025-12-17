console.log("lab 1");

const fullName = "John Doe";

const birthYear = 2004;

const isStudent = true;

console.log(`Name: ${fullName}`);
console.log(`Birth Year: ${birthYear}`);
console.log(`Is Student: ${isStudent}`);

const age = new Date().getFullYear() - birthYear;

console.log(`Age: ${age}`);

console.log(`Name is ${fullName} , age is ${age} , and student status is ${isStudent}`);