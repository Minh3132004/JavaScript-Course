console.log("Video 33");

let global = "I am a global variable";

function outerFunction() {
    let outerVar = "I am from outer function";
    console.log(global);
    console.log(outerVar);
}

outerFunction();
console.log(outerVar); // Lỗi: outerVar is not defined