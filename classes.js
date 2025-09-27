//Cleaner syntax for creating objects and inheritance compared to prototypes.
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  greet() {
    return `Hello, my name is ${this.name}`;
  }
}

const person= new Person("Praise", 17);
console.log(person.greet()); // Hello, my name is Praise