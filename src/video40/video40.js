console.log("Video 40");

const array = [1 , 2 , 3 , 4 , 5 ];
console.log(array);

// For each to read data 
array.forEach((item, index) => {
    console.log(`Item at index ${index}: ${item}`);
});

// Map to create a new array with modified data
const newArray = array.map((item, index) =>  {
    return item * 2 ; 
});

console.log("New Array:", newArray);