console.log("Bai thuc hanh 2");

class Blog {
    constructor(id, title, author, content) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.content = content;
    }
}

let blogs = [];

const getBlogs = async () => {
    const response = await fetch("http://localhost:8000/blogs");
    const data = await response.json();
    return data;
}

const renderBlogs = async () => {
    blogs = await getBlogs();
    const blogList = document.getElementById("bloglist");
    blogs.forEach(blog => {
        blogList.innerHTML += `
            <tr>
                <td>${blog.id}</td>
                <td>${blog.title}</td>
                <td>${blog.author}</td>
                <td>${blog.content}</td>
                <td><button id="deleteBtn${blog.id}">Xóa</button></td>
            </tr>
        `;
    });

    blogs.forEach(blog => {
        const deleteBtn = document.getElementById(`deleteBtn${blog.id}`);
        console.log(deleteBtn)
        deleteBtn.addEventListener("click", async () => {
            const response = await fetch(`http://localhost:8000/blogs/${blog.id}`, {
                method: "DELETE"
            });
            if (response.ok) {
                console.log("Blog deleted successfully");
            } else {
                console.log("Failed to delete blog");
            }
            alert("Blog deleted: " + blog.title);
            window.location.reload();
        });
    });

}

renderBlogs();

const createBtn = document.getElementById("createBtn");
createBtn.addEventListener("click", async () => {
    const title = document.getElementById("title").value;
    const author = document.getElementById("author").value;
    const content = document.getElementById("content").value;
    const newBlog = new Blog(blogs.length + 1, title, author, content);
    const response = await fetch("http://localhost:8000/blogs", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(newBlog)
    });

    if (response.ok) {
        alert("Blog created successfully!");
        window.location.href = "baithuchanh2.html";
    } else {
        alert("Failed to create blog.");
    }
});
