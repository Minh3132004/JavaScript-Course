console.log("Video 39");

const fruits = ["Apple", "Banana", "Cherry", "Date"];

// Sử dụng vòng lặp for để in từng phần tử trong mảng
for(let i = 0; i < fruits.length; i++) {
    console.log(fruits[i]);
}

console.log("----------------------");  

// Sử dụng vòng lặp forEach để in từng phần tử trong mảng
fruits.forEach((element) => {
    console.log(element);
});

fruits.forEach(function (value, index){
    console.log(`Fruit at index ${index} is ${value}`);
}
);

// // Tách hàm ra và đặt tên
// const printElement = (element) => {
//     console.log(element);
// };

// // Truyền tên hàm vào forEach
// fruits.forEach(printElement);