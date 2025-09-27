//modules let you split your JavaScript code into separate files and reuse them.
import { add, multiply, division} from './modexp';

console.log("2 + 3 =", add(2, 3));        // 2 + 3 = 5
console.log("4 × 5 =", multiply(4, 5));   // 4 × 5 = 20
console.log("70 /2=", division(70, 2));                  // PI = 3.14159