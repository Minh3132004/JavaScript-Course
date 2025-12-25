console.log("Video 66");

//Promise để xử lý bất đồng bộ
fetch("http://localhost:8000/users")
    .then(res => res.json()) //chuyển đổi dữ liệu sang json
    .then(data => console.log(data)
);

//Async/Await để xử lý bất đồng bộ

const getData = async () => {
    const response = await fetch("http://localhost:8000/users");
    const data = await response.json();
    console.log(data);
}

getData();