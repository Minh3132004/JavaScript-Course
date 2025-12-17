console.log("Video 41");

const array = [1 , 2 , 3 , 4 , 5 ];
console.log(array);

const filteredArray = array.filter((item) => {
    return item % 2 === 0 ; // Lọc các số chẵn
}); 

console.log("Filtered Array (Even Numbers):", filteredArray);

const user = [{name: "Juan", age: 25},
              {name: "Karla", age: 30},
              {name: "Miguel", age: 20},
              {name: "María", age: 35}];

const adults = user.filter((person) => {
    return person.age >= 21 ; // Lọc những người từ 21 tuổi trở lên
});

console.log("Adults:", adults);