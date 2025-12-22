console.log("Video 62");


//Promise + Async/Await

console.log("1")

const myPromise = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("2");
        }, 3 * 1000);
    });
}

//Cách 1 : sử dụng await để chờ Promise hoàn thành
// const asyncRun = async () => {

//     const result = await myPromise();
//     console.log(result);
//     console.log("3")
// }

// asyncRun();


//Cách 2 : sử dụng then để lấy kết quả từ Promise

myPromise().then((result) => {
    console.log(result);
    console.log("3")
});



//----------------------------------------

//Không dùng Promise + Async/Await

// console.log("1")

// setTimeout(() => {
//     console.log("2")
// }, 3 * 1000);

// console.log("3")
