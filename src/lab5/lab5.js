console.log("Lab 5");

// Tạo class User với các thuộc tính id, name, email
class User {
    constructor(id, name, email) {
        this.id = id;
        this.name = name;
        this.email = email;
    }
}

const getUser = async () => {
    const res = await fetch("http://localhost:8000/users");
    const data = await res.json();
    return data;
}

let users = [];

const getUsers = async () => {
    users = await getUser();
    console.log(users);
    const userList = document.getElementById("user-list");
    users.forEach(user => {
        userList.innerHTML += `
    <tr>
        <td>${user.id}</td>
        <td>${user.name}</td>
        <td>${user.email}</td>
    </tr>
    `;
    });
}

getUsers();



// Sử dụng data từ API để hiển thị danh sách người dùng trong bảng HTML

// const getUser = async () => {
//     const res = await fetch("http://localhost:8000/users");
//     const data = await res.json();
//     console.log(data);
//     const userList = document.getElementById("user-list");
//     data.forEach(user => {
//         userList.innerHTML += `
//     <tr>
//         <td>${user.id}</td>
//         <td>${user.name}</td>
//         <td>${user.email}</td>
//     </tr>
//     `;
//     });
// }

// getUser();