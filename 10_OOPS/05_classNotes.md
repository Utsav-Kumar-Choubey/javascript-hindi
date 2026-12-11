### JavaScript Classes – From Constructor Functions to Modern OOP

I'll connect everything you have learned so that classes don't feel like a completely new topic.

# 1. First, why did JavaScript introduce Classes?
Earlier, we created objects using constructor functions.

For example:

```javascript
function Student(name, age, branch) {

    this.name = name;
    this.age = age;
    this.branch = branch;

}

Student.prototype.introduce = function() {

    console.log(`I am ${this.name}`);

};

const s1 = new Student("Utsav", 21, "CSE");

s1.introduce();
```

This works perfectly.

But imagine you have many constructor functions, properties, and methods.

The code can become difficult to organize.

JavaScript introduced the class syntax in ES6 (2015) to provide a cleaner and more organized way to create objects and implement object-oriented programming.

A class is essentially a blueprint for creating objects.

Think of a college admission form:
- Every student has a name.
- Every student has an age.
- Every student has a branch.
- Every student can introduce themselves.
A class defines this common structure and behavior. Individual objects are created from it.

# 2. How to create a Class in JavaScript?
Let's convert our previous constructor function into a class.

Traditional way:
```javascript
function Student(name, age) {

    this.name = name;
    this.age = age;

}

Student.prototype.introduce = function() {

    console.log(`Hello, I am ${this.name}`);

};

const s1 = new Student("Utsav", 21);
```


Modern way using Class:
```javascript
class Student {

    constructor(name, age) {

        this.name = name;
        this.age = age;

    }

    introduce() {

        console.log(`Hello, I am ${this.name}`);

    }

}

const s1 = new Student("Utsav", 21);

s1.introduce();
Output:
Hello, I am Utsav
Notice that the code is much more organized.
```

Now let's understand every part.

# 3. Understand the four important parts of a Class
A. class Student

```javascript
class Student {

}
```

This creates a class named Student.

Think of it as a blueprint that describes what student objects should contain and what they should be able to do.

B. constructor()
```javascript
constructor(name, age) {
    this.name = name;
    this.age = age;
}
```

The constructor is a special method inside a class.

It is automatically executed when you create a new object using new.

For example:
```javascript
const s1 = new Student("Utsav", 21);
```
JavaScript calls the constructor and passes:
- name = "Utsav"
- age = 21
Then:
```javascript
this.name = name;
this.age = age;
```
creates properties on the newly created object.

Important: A class can have only one constructor method.

C. Methods
```javascript
introduce() {

    console.log(`Hello, I am ${this.name}`);

}
```

Methods define the behavior of objects created from the class.

You can create multiple methods:

```javascript
class Student {

    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    introduce() {
        console.log(`I am ${this.name}`);
    }

    showAge() {
        console.log(`My age is ${this.age}`);
    }

}

const s1 = new Student("Utsav", 21);

s1.introduce();
s1.showAge();
Output:
I am Utsav
My age is 21
```

D. Creating objects using new
```javascript
const s1 = new Student("Utsav", 21);

const s2 = new Student("Rahul", 22);
```
Just like constructor functions, you use the new operator with classes.

Each object gets its own properties, but the methods are shared through the class's prototype.

# 4. Where are the methods stored in a Class?
This is very important because you have already learned prototypes.

Look at this:
```javascript
class Student {

    constructor(name) {
        this.name = name;
    }

    introduce() {
        console.log(this.name);
    }

}

const s1 = new Student("Utsav");
```

Now check:
```javascript
console.log(
    Object.hasOwn(s1, "introduce")
);
Output:
false
```

Why?

Because introduce() is not stored directly inside s1.

It is stored inside:
```javascript
Student.prototype
```

Check it:
```javascript
console.log(
    Object.hasOwn(Student.prototype, "introduce")
);
Output:
true
```

And:
```javascript
console.log(
    Object.getPrototypeOf(s1) === Student.prototype
);
Output:
true
```

This is exactly why understanding prototypes before classes was important!

Remember:
- Properties initialized using this in the constructor belong to individual objects.
- Ordinary methods defined in the class belong to the class's prototype.

# 5. Can we use call() with Classes?
Yes! You can use call() with ordinary class methods.

But there is one important difference when using class constructors.

Let's understand both situations.
Situation A: Using call() with a class method
```javascript
class Student {

    constructor(name) {
        this.name = name;
    }

    introduce() {
        console.log(`Hello, I am ${this.name}`);
    }

}

const s1 = new Student("Utsav");
const s2 = new Student("Rahul");

s1.introduce.call(s2);
Output:
Hello, I am Rahul
```

Why?

Normally:
```javascript
s1.introduce();
```

Here, this refers to s1.

But:
```javascript
s1.introduce.call(s2);
```

Here, we explicitly tell JavaScript that this should refer to s2.

So yes, call() works with class methods.
Situation B: Can we use call() to invoke a class constructor?
No!

Look at this:
```javascript
class Person {

    constructor(name) {
        this.name = name;
    }

}

class Student extends Person {

    constructor(name, branch) {

        Person.call(this, name);

        this.branch = branch;

    }

}
```

This will throw a TypeError.

Why?

Because JavaScript class constructors cannot be called like normal functions. They must be invoked using new or through super() in a derived class constructor.

Then how do we reuse the parent constructor?

We use extends and super().

# 6. Class Inheritance – extends and super
This is one of the biggest advantages of classes.

Suppose you have two classes:
- Person
- Student
Every student is also a person.

A person has:
- Name
- Age
A student has:
- Name
- Age
- Branch
Instead of writing the same properties again, we can inherit them.
Example

```javascript
class Person {

    constructor(name, age) {

        this.name = name;
        this.age = age;

    }

    introduce() {

        console.log(`My name is ${this.name}`);

    }

}

class Student extends Person {

    constructor(name, age, branch) {

        super(name, age);

        this.branch = branch;

    }

    showBranch() {

        console.log(`My branch is ${this.branch}`);

    }

}

const s1 = new Student("Utsav", 21, "CSE");

s1.introduce();
s1.showBranch();
Output:
My name is Utsav
My branch is CSE
```

Let's understand two important keywords.

A. extends
```javascript
class Student extends Person
```

It means Student inherits from Person.

Student can access the methods of Person.

B. super()
```javascript
super(name, age);
```

It calls the parent class constructor.

It initializes the properties defined by the parent constructor.

Important rules:
- In a derived class constructor, you must call super() before accessing this.
- super() is used to call the parent constructor.
- super.methodName() can call a parent class method.

# 7. What are Static Methods in Classes?
Sometimes we want a method that belongs to the class itself rather than its individual objects.

We use the static keyword.

Example:
```javascript
class Student {

    constructor(name) {
        this.name = name;
    }

    static collegeInfo() {
        console.log("Our college is JUT");
    }

}

Student.collegeInfo();
Output:
Our college is JUT
```

Notice:
```javascript
Student.collegeInfo();
```

We call the method using the class name.

But:
```javascript
const s1 = new Student("Utsav");
s1.collegeInfo();
```

This will give an error because collegeInfo() is not available through the instance's prototype chain.

Remember the difference:
Normal method	            Static method
Defined on Class.prototype	Defined on the class itself
Called using an instance	Called using the class
s1.introduce()	            Student.collegeInfo()

This is similar to the earlier example:
```javascript
Student.course = "B.Tech";
```

Both properties and static methods belong to the constructor function (class), not its instances.

# 8. Getters and Setters (Basic Understanding)
Classes also support getters and setters.

They allow you to access and update values using property-like syntax while executing methods behind the scenes.

Example:
```javascript
class Student {

    constructor(name) {
        this._name = name;
    }

    get name() {
        return this._name;
    }

    set name(value) {
        this._name = value;
    }

}

const s1 = new Student("Utsav");

console.log(s1.name);

s1.name = "Rahul";

console.log(s1.name);
Output:
Utsav
Rahul
```

Notice:
```javascript
s1.name
```

We don't use parentheses because get name() behaves like a property when accessed.

Similarly:
```javascript
s1.name = "Rahul";
```

Invokes the setter.

You will use getters and setters when you want to control how properties are read or updated.

# 9. Where do we actually use Classes?
Classes are useful when you want to create multiple objects that share a common structure and behavior.

Some examples:
Application	            Example classes
College management	    Student, Teacher, Course
Banking application	    Account, Customer, Transaction
E-commerce website	    Product, Cart, Order, Customer
Games	                Player, Enemy, Weapon
Full-stack applications	User, Admin, Post, Comment

For example, in an e-commerce application:
```javascript
class Product {

    constructor(name, price) {
        this.name = name;
        this.price = price;
    }

    showDetails() {
        console.log(`${this.name}: ₹${this.price}`);
    }

}

const p1 = new Product("Laptop", 50000);
const p2 = new Product("Mobile", 20000);

p1.showDetails();
p2.showDetails();
```

This is how you can organize related data and behavior.

You will encounter classes in JavaScript applications, especially when working with object-oriented code, libraries, and frameworks.

However, remember that JavaScript doesn't require you to use classes everywhere. Many applications also use plain objects and functions.

# 10. Some important rules about Classes

Remember these:
1. A class can have only one constructor().
2. You must use new to create an object from a class.
3. Class methods are stored on the prototype by default.
4. static methods belong to the class itself.
5. Use extends for inheritance.
6. Use super() to call the parent constructor.
7. You can use call() with normal class methods, but not to invoke a class constructor.
8. Class bodies execute in strict mode.
