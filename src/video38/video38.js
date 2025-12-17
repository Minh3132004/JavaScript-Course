console.log("Video 38");

const name = ["Juan", "Karla", "Miguel", "María"];


console.log(name[0]); // Juan

console.log(name[5]); // undefined

name[4] = "Minh"; // Thêm phần tử mới vào mảng

console.log(name);

console.log("Độ dài của mảng là " + name.length);

name[1] = "Carlos"; // Thay đổi phần tử trong mảng
console.log(name[1]); // Carlos


name.push("Luisa"); // Thêm phần tử vào cuối mảng
console.log(name);

name.unshift("Ana"); // Thêm phần tử vào đầu mảng
console.log(name);

name.pop(); // Xóa phần tử cuối mảng
console.log(name);

name.shift(); // Xóa phần tử đầu mảng
console.log(name);