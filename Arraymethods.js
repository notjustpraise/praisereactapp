let nums = [6,9,15,18,21];
//push means addition of an item to the end

nums.push(24);
console.log("the new numbers after push is:", nums);

nums.unshift(3);
console.log("the new number after unshift is:", nums);

let cubenums = nums.map(n=>console.log(n*n*n));
console.log(cubenums)