class Student {
  constructor(name) {
   this.name = name;
   }

  greet() {
   console.log(`Hello, ${this.name}`);
   }
}

const s1 = new Student("Alice");
s1.greet();

// A. What is the output?
// Hello, Alice

// B. What is the value of this.name ?
// Alice

// C. Which is the object here?
// s1

// D. What is the purpose of the new keyword in this program?
// The new keyword is used to create a new object (s1) from the Student class.


