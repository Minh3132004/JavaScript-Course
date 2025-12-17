console.log("Video 26");

if (10 > 5) {
    console.log("10 is greater than 5");
}

const age = 20;
if (age >= 18) {
    console.log("You are an adult.");
} else {
    console.log("You are a minor.");
}


const score = 10;

if (score >= 9) {
    console.log("You got an A!");
}
else {
    if (score >= 6 && score < 9) {
        console.log("You got a B!");
    }
    else {
        console.log("You failed.");
    }
}


const month = "March";

switch (month) {
    case "January":
        console.log("It's January, the start of the year!");
        break;
    case "February":
        console.log("It's February, the month of love!");
        break;
    case "March":
        console.log("It's March, spring is coming!");
        break;
    default:
        console.log("It's some other month.");
}