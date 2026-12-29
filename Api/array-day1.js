const students = [
    { id: 1, name: "Arun", age: 20, marks: 85, passed: true },
    { id: 2, name: "Priya", age: 21, marks: 92, passed: true },
    { id: 3, name: "Rahul", age: 19, marks: 35, passed: false },
    { id: 4, name: "Divya", age: 20, marks: 78, passed: true }
];

const names = students.map(student => student.name);
console.log(names);

const Pass=students.filter(
    student=> student.marks>=40
);
console.log(Pass);

const student=students.find(
    student =>student.id===2
);
console.log(student);

const index = students.findIndex(
    student=>student.age===19
);
console.log(index);

const result=students.some(
    student=>student.marks<40
);
console.log(result);

const res = students.every(
    student => student.marks >= 40
);
console.log(result);

const total = students.reduce(
    (acc, student) => acc + student.marks, 0
);
console.log(total);

const skills = ["Java", "React", "Python"];
console.log(skills.includes("React"));
console.log(skills.includes("Angular"));
