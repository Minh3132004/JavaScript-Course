console.log("Video 63");

// const getData = async () => {
//     const response = await fetch("http://localhost:8000/users");
//     return response;
// }

// getData().then(async (data) => console.log(await data.json()));


const response = fetch("http://localhost:8000/users"); //fetch trả về 1 Promise

response.then(res =>res.json()).then(data => console.log(data));

