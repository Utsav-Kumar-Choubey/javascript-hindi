// Imp  (Ex - 1)
// class User {
//   constructor(age) {
//     this.age = age;
//   }

//   get age() {
//     return this._age;
//   }

//   set age(value) {
//     this._age = value;
//   }
// }

// const user1 = new User(21);

// // Check own properties
// console.log(Object.keys(user1));

// // Check whether age is an own property
// console.log(user1.hasOwnProperty("age"));

// // Check whether _age is an own property
// console.log(user1.hasOwnProperty("_age"));

// // Check the getter/setter descriptor
// console.log(
//   Object.getOwnPropertyDescriptor(
//     User.prototype,
//     "age"
//   )
// );



// (Ex - 2)
// class Student {
//   constructor(firstName, lastName) {
//     this.firstName = firstName;
//     this.lastName = lastName;
//   }

//   get fullName() {
//     return this.firstName + " " + this.lastName;
//   }

//   set fullName(value) {
//     const parts = value.split(" ");

//     this.firstName = parts[0];
//     this.lastName = parts[1];
//   }
// }

// const student1 = new Student("Utsav", "Choubey");

// console.log(student1.fullName);
// // Utsav Choubey

// student1.fullName = "Rahul Kumar";

// console.log(student1.fullName);
// // Rahul Kumar


// (Ex - 3) (IMP)
class User {

  // 1. Initialize the object
  constructor(age) {
    this.age = age;
  }

  // 2. Read the value
  get age() {
    return this._age;
  }

  // 3. Assign and validate the value
  set age(value) {
    if (value < 0) {
      console.log("Invalid age!");
      return;
    }

    this._age = value;
  }
}

const user1 = new User(21);

// Read
console.log(user1.age); // 21

// Update
user1.age = 25;

console.log(user1.age); // 25

// Invalid update
user1.age = -5;

console.log(user1.age); // 25