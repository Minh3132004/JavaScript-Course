console.log("Video 55");

const element = document.getElementById("myBtn");
console.log(element);

element.addEventListener("click", () => {
    const nameInput = document.getElementById("nameInput");
    console.log(nameInput.value);
    localStorage.setItem("name", nameInput.value);
    document.getElementById("displayName").textContent = localStorage.getItem("name");
});
