console.log("Video 28");

// For loop example
for (let i = 0; i <= 5; i++) {
    console.log("Iteration number: " + i);
}

// While loop example
let count = 0;

while (count < 5) { // Loop will run as long as count is less than 5 , if fasle it will stop
    console.log("Count is: " + count);
    count++;
}

// Do-while loop example
let number = 5;

do {
    console.log("Number is: " + number);
    number++;
} while (number < 5); // Loop will run at least once even if the condition is false


// Break statement example
for (let j = 0; j < 10; j++) {
    if (j === 5) {
        console.log("Breaking the loop at j = " + j);
        break; // Exit the loop when j equals 5
    }
    console.log("j is: " + j);
}

// Continue statement example
for (let k = 0; k < 10; k++) {
    if (k === 5) {
        continue; // Skip even numbers
    }
    console.log("k is: " + k); // This will print all numbers except 5
}