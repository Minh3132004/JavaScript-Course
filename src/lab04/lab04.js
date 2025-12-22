console.log("Lab 4");

const btnLogin = document.getElementById("loginBtn");
console.log(btnLogin);
const inputUsername = document.getElementById("username");
const inputPassword = document.getElementById("password");

btnLogin.addEventListener("click", () => {
    if(inputUsername.value === "admin" && inputPassword.value === "password123") {
        alert("Login successful!");
        window.location.href = "https://google.com";
    } else {
        alert("Invalid username or password.");
        const errorMessage = document.getElementById("errorMessage");
        errorMessage.textContent = "Please check your credentials and try again.";
        errorMessage.style.color = "red";
    }
});