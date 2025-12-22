console.log("Video 53");

const element = document.getElementById("myBtn");
console.log(element);

let check = true ; 

element.addEventListener("click", () => {
    const heading = document.getElementById("myHeading");
    if(check){
        heading.innerHTML = "You changed the text!";
        heading.style.color = "blue";
        heading.style.fontSize = "40px";
        heading.style.fontFamily = "Arial, sans-serif";
    } else {
        heading.innerHTML = "Welcome to Video 53";
        heading.style.color = "black";
        heading.style.fontSize = "initial";
        heading.style.fontFamily = "initial";
    }
    check = !check ;
});