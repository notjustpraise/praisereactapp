//Destructuring in JavaScript (ES6) is a way to unpack values from arrays or objects into variables.

// array destructing

const numbers = [100, 200, 300];

// Destructure values
const [a, b, c] = numbers;

console.log(a); // 100
console.log(b); // 200
console.log(c); // 300



//object destructing

const personalinfo = { name: "Chikamso", age: 17};

// Destructure properties
const { name, age } = personalinfo;

console.log(name); // Chikamso
console.log(age);  // 20




// skipping and default values

const colors = ["red", "blue"];

// Skip first, add default
const [, second, third = "green"] = colors;

console.log(second); // blue
console.log(third);  // green