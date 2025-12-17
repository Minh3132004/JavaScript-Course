console.log("Video 44");

const sv1 = {name: "Juan", age: 20, major: "Computer Science", address: {city: "New York", country: "USA"}};
const sv2 = {name: "Karla", age: 22, major: "Mathematics", address: {city: "Los Angeles", country: "USA"}};
const sv3 = {name: "Miguel", age: 19, major: "Physics", address: {city: "Chicago", country: "USA"}};
const sv4 = {name: "María", age: 21, major: "Chemistry", address: {city: "Houston", country: "USA"}};


const sv = [sv1, sv2, sv3, sv4];

console.log(sv);

sv.forEach((student) => {
    console.log(student.name + " - " + student.major);
}); 

console.log("---------------")

for(let key in sv1) {
    console.log(key + ": " + sv1[key]);
}


console.log("---------------")

for(let [key, value] of Object.entries(sv2) ) {
    console.log(key + ": " + value);
}