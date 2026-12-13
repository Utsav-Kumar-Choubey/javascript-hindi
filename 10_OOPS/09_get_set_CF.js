// Method A: Define getters and setters inside the constructor

// function Student(firstName, lastName) {
//   this.firstName = firstName;
//   this.lastName = lastName;

//   Object.defineProperty(this, "fullName", {
//     get: function () {
//       return this.firstName + " " + this.lastName;
//     },

//     set: function (value) {
//       const parts = value.split(" ");

//       this.firstName = parts[0];
//       this.lastName = parts[1];
//     }
//   });
// }

// const student1 = new Student("Utsav", "Choubey");

// console.log(student1.fullName);
// // Utsav Choubey

// student1.fullName = "Rahul Kumar";

// console.log(student1.fullName);
// // Rahul Kumar



// Method B: Define getters and setters on the prototype

function Student(firstName, lastName) {
  this.firstName = firstName;
  this.lastName = lastName;
}

Object.defineProperty(Student.prototype, "fullName", {
  get: function () {
    return this.firstName + " " + this.lastName;
  },

  set: function (value) {
    const parts = value.split(" ");

    this.firstName = parts[0];
    this.lastName = parts[1];
  }
});

const student1 = new Student("Utsav", "Choubey");
const student2 = new Student("Rahul", "Kumar");

console.log(student1.fullName); // Utsav Choubey
console.log(student2.fullName); // Rahul Kumar

student1.fullName = "Aman Singh";

console.log(student1.fullName); // Aman Singh