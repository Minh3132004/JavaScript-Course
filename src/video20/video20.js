console.log("Video 20");

const a = 10;
const b = 5;
const c = 15;

// arithmetic operators

console.log("a + b =", a + b); // addition
console.log("a - b =", a - b); // subtraction
console.log("a * b =", a * b); // multiplication
console.log("a / b =", a / b); // division
console.log("c % b =", c % a); // modulus

let d = 5 ; 
console.log("Initial value of d:", d);

let e = d++ ;  // tăng d sau khi gán
console.log("Value of d (d++):", e);

d = 5; // reset d
e = ++d ; // tăng d trước khi gán
console.log("Value of d (++d):", d);

// comparison operators

console.log("Is a equal to b?", a == b); // equal
console.log("Is a not equal to b?", a != b); // not equal
console.log("Is a greater than b?", a > b); // greater than
console.log("Is a less than b?", a < b); // less than
console.log("Is a greater than or equal to b?", a >= b); // greater than or equal to
console.log("Is a less than or equal to b?", a <= b); // less than or equal to
console.log("Is a equal to '10'?", a === '10'); // strict equal
console.log("Is a equal to '10'?", a == '10'); // loose equal

// logical operators

const isAdult = true;
const hasID = false;

console.log("Is adult and has ID?", isAdult && hasID); // logical AND
console.log("Is adult or has ID?", isAdult || hasID); // logical OR
console.log("Is not adult?", !isAdult); // logical NOT
