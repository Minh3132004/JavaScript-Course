console.log("Bai thuc hanh 1");

const createBtn = document.getElementById("createBtn");

const todoList = JSON.parse(localStorage.getItem("todo")) || [];

class Todo {
    constructor(id , name) {
        this.id = id;
        this.name = name;
    }   
}

createBtn.addEventListener("click", () => {
    const todoInput = document.getElementById("todo");
    let t = new Todo(todoList.length + 1, todoInput.value);
    todoList.push(t);
    localStorage.setItem("todo", JSON.stringify(todoList));
    alert("Todo created: " + todoInput.value);
    window.location.href = "baithuchanh1.html";
});
