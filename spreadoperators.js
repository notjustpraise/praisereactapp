// The spread operator in JavaScript is written as .... It’s used to "spread out" elements of an array or object.
// spread on arrays
const nums = [10, 20, 30];
const Snums = [...nums, 40, 50];

console.log("this is the spread numbers:"+ Snums); 


//spread with  object
const personalinfo= { name: "Chikamso",level:"200", age: 17 };
const updatedPersonalinfo = { ...personalinfo, country: "Nigeria" };

console.log(updatedPersonalinfo);


//spread in function call
function add(a, b, c, d) {
  return a + b + c+ d;
}

const values = [2, 4, 6, 8];
console.log(add(...values)); 