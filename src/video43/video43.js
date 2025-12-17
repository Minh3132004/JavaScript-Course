console.log("Video 43");

const sv1 = {name: "Juan", age: 20, major: "Computer Science", address: {city: "New York", country: "USA"}};
const sv2 = {name: "Karla", age: 22, major: "Mathematics", address: {city: "Los Angeles", country: "USA"}};
const sv3 = {name: "Miguel", age: 19, major: "Physics", address: {city: "Chicago", country: "USA"}};
const sv4 = {name: "María", age: 21, major: "Chemistry", address: {city: "Houston", country: "USA"}};


//Get data
console.log(sv1);
console.log(sv2.address.city); // Los Angeles

//Set data 
sv1.age = 21; // Thay đổi tuổi của sv1
console.log(sv1.age); // 21

//Thêm thuộc tính mới
sv3.email = "vubinhminh@gmail.com";
console.log(sv3.email);

//Xóa thuộc tính
delete sv4.major;
console.log(sv4.major); // undefined