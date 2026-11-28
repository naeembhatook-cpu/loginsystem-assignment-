
let students = ["Ali", "Ahmed", "Qadir", "Raza", "Bilal"];

let userName = prompt("Enter your name:");

let found = false;

for (let i = 0; i < students.length; i++) {

    if (userName === students[i]) {

        found = true;

        alert("Welcome! You are allowed.");

        console.log("Access Granted");

        console.log("Array Index:", i);

        break;
    }
}

if (found === false) {

    alert("Sorry! You are not allowed.");

    console.log("Access Denied");

}
