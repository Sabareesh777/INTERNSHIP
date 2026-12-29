const marks = 85;
const result = marks >= 40 ? "Passed" : "Failed";
console.log(result);

const Login = true;
console.log(Login && "Welcome!");

const username = "";
console.log(username || "User");

const student = {name: "Arun",city:"Chennai"};
console.log(student?.address);

const score = 0;
console.log(score ?? 100);
console.log(score || 100);