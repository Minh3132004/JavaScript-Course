console.log("Video 31");

function multiply(a, b) {
    return a * b;
}
console.log("Multiply 4 and 5: " + multiply(4, 5));


// tên hàm , tham số arrow function , trả về giá trị
const greet = (name) => {
    return `Hi, ${name}!`;
};
console.log(greet("Bob"));


const add = (x,y) => {
    return x + y;
}
console.log("Add 7 and 3: " + add(7, 3));

const sum = (a, b) => {
    if(typeof a !== 'number' || typeof b !== 'number') {
        return "Both parameters must be numbers.";
    }
    return a + b;
}

console.log("Sum of 5 and 3 is: " + sum(5, 3));
console.log("Sum string and number: " + sum("5", 3));