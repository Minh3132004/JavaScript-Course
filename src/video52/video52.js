console.log("Video 52");

const element = document.getElementById("myBtn");
console.log(element);

let check = true ; 

element.addEventListener("click", () => {
    const heading = document.getElementById("myHeading");
    if(check){
        heading.innerHTML = "You changed the text!";
    } else {
        heading.innerHTML = "Welcome to Video 52";
    }
    check = !check ;
});