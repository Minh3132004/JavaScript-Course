const todoList = JSON.parse(localStorage.getItem("todo")) || [];
console.log(todoList);

// Hiển thị danh sách todo
const displayTodo = () => {
    const todoDisplay = document.getElementById("todoTableBody");
    console.log(todoDisplay);
    todoList.forEach(todo => {
        todoDisplay.innerHTML += `
            <tr>
                <td>${todo.id}</td>
                <td>${todo.name}</td>
                <td><button id="deleteBtn${todo.id}">Xóa</button></td>
            </tr>
        `;
    });
}

displayTodo();

// Xóa todo

todoList.forEach(todo => {
    const deleteBtn = document.getElementById(`deleteBtn${todo.id}`);
    deleteBtn.addEventListener("click", () => {
        let newArray = todoList.filter((element , index) => {
            return element.id !== todo.id; // chọn những phần tử không có id trùng với todo.id
        });
        localStorage.setItem("todo", JSON.stringify(newArray));
        alert("Todo deleted: " + todo.name);
        window.location.href = "baithuchanh1.html";
    });
});