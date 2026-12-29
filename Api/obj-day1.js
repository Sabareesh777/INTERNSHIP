const student = { name: "Arun",age: 20,marks: 85 };
const { name, age, marks } = student;
console.log(name, age, marks);

const skills = ["Java", "React"];
const newSkills = [...skills, "Node.js"];
console.log(newSkills);

function showSkills(first, ...remaining) {
    console.log(first);
    console.log(remaining);
}
showSkills("Java", "React", "Python");

console.log(Object.keys(student));
console.log(Object.values(student));
console.log(Object.entries(student));