# JavaScript Prototype – Understand It Once and Remember Forever
Let's understand Prototype in JavaScript from absolute zero.

I want you to understand three things:
1. What is a prototype?
2. Why do we need prototypes?
3. How does JavaScript actually use prototypes behind the scenes?
Once these three things become clear, you'll understand JavaScript objects, constructors, the new operator, classes, and inheritance much more easily.

# 1. First, understand a problem
Suppose you are creating a website where you have 1,000 users.

Every user has:
- Name
- Age
- Email
- A method called introduce().
You might write:

```javascript
const user1 = {
    name: "Utsav",
    age: 21,

    introduce: function() {
        console.log("Hello, I am " + this.name);
    }
};

const user2 = {
    name: "Rahul",
    age: 22,

    introduce: function() {
        console.log("Hello, I am " + this.name);
    }
};
```

Can you see the problem?

Both objects have the same introduce() method.

Imagine creating 1,000 users. You would be creating the same method again and again.

This is unnecessary duplication.

Can we create the method once and allow all users to share it?

Yes! That's where prototypes become useful.

# 2. What is a Prototype?
A prototype is an object from which another object can inherit properties and methods.

In simple language:
Imagine you have a common instruction book that contains methods that multiple objects can use.

Instead of giving every object its own copy of those methods, JavaScript allows objects to look up missing properties and methods in another object called their prototype.


Both objects can use the same method without having their own separate copies of it.

This is the central idea of prototypes.


# 3. Let's create our first prototype example
Remember the constructor function and new operator that you learned earlier?

Now we will connect that concept with prototypes.

```javascript
function User(name, age) {

    this.name = name;
    this.age = age;

}

User.prototype.introduce = function() {

    console.log("Hello, I am " + this.name);

};

const user1 = new User("Utsav", 21);

const user2 = new User("Rahul", 22);

user1.introduce();

user2.introduce();
Output:
Hello, I am Utsav
Hello, I am Rahul

```

Let's understand what happened.

Step 1: We created a constructor function called User.
function User(name, age) {
    this.name = name;
    this.age = age;
}
Step 2: We added a method to its prototype.
User.prototype.introduce = function() {
    console.log("Hello, I am " + this.name);
};
Notice something important:

We did not write:
this.introduce = function() {};
Instead, we wrote:
User.prototype.introduce = function() {};
This means we are adding the method to the shared prototype object, not directly to each individual user.

Step 3: We created two objects.
const user1 = new User("Utsav", 21);

const user2 = new User("Rahul", 22);
Because we used new, both objects are connected to User.prototype.

Step 4: Both objects can access introduce().

JavaScript finds the method in their shared prototype.

# 4. What exactly happens when we use the new operator?
This is extremely important because you have already studied the new operator.

When you write:
const user1 = new User("Utsav", 21);
JavaScript performs approximately four operations:
1. Creates a new empty object.
2. Links that object's internal prototype to User.prototype.
3. Executes the constructor function with this referring to the new object.
4. Returns the new object (unless the constructor explicitly returns another object).

The important connection is step 2.

The new operator establishes the prototype relationship automatically.

You don't need to manually connect every object.

# 5. The most important confusion: prototype vs proto
Many beginners get confused between these two.

They look similar, but they are not the same.

Let's understand.

Consider:

```javascript
function User(name) {
    this.name = name;
}

const user1 = new User("Utsav");
```

Now check:
```javascript
console.log(User.prototype);
console.log(user1.__proto__);
```

Both refer to the same prototype object.
User.prototype === user1.__proto__
// true

Remember this:
- User.prototype is the object that will be used as the prototype of instances created with new User().
- user1.__proto__ exposes the prototype of user1 (though it is a legacy accessor).

The modern recommended way to inspect an object's prototype is:

```javascript
Object.getPrototypeOf(user1);
```

And you can check:
```javascript
Object.getPrototypeOf(user1) === User.prototype;
// true
```

# 6. What is the Prototype Chain?
Now let's move one level deeper.

Suppose you write:
```javascript
const user1 = new User("Utsav");

user1.toString();
```
But wait!

Where did toString() come from?

We never created this method inside User.

So how can user1 use it?

This is where the Prototype Chain comes into the picture.

JavaScript searches for a property or method in this order:
1. First, it searches inside user1 itself.
2. If it cannot find it, it searches inside User.prototype.
3. If it still cannot find it, it searches in the prototype of User.prototype.
4. This process continues until it reaches null.

This is called the Prototype Chain.

JavaScript uses this chain to look up properties and methods.

For example:

```javascript
user1.toString();
```

JavaScript:
- Checks user1.
- Checks User.prototype.
- Checks Object.prototype.
- Finds toString() and executes it.
This is called Prototype Inheritance.

The object can access properties and methods from its prototype chain.


# 7. Can we add properties and methods to a prototype later?
Yes! This is another important feature.

You can add a method to a prototype even after creating objects.

Example:
```javascript
function User(name) {
    this.name = name;
}

const user1 = new User("Utsav");
const user2 = new User("Rahul");

// Adding method after creating objects
User.prototype.sayHello = function() {
    console.log("Hello " + this.name);
};

user1.sayHello();
user2.sayHello();
Output:
Hello Utsav
Hello Rahul
```
Why does this work?

Because both objects are connected to the same User.prototype object.

When JavaScript searches for sayHello(), it finds the newly added method.

Remember: Changes to a shared prototype are visible to objects that inherit from it.

# 8. Can we change an object's property if it comes from a prototype?
Yes. But there is an important concept called Property Shadowing.

Suppose:
```javascript
function User() {}

User.prototype.city = "Jamshedpur";

const user1 = new User();

console.log(user1.city);
Output:
Jamshedpur
```

Here, city is not directly inside user1. JavaScript finds it in User.prototype.

Now let's change it:
```javascript
user1.city = "Ranchi";

console.log(user1.city);
console.log(User.prototype.city);
Output:
Ranchi
Jamshedpur
```
What happened?

JavaScript created a new own property called city inside user1.

It did not modify the original property inside User.prototype.

This is called Property Shadowing.

# 9. Where else do we use prototypes in JavaScript?
Here is something interesting.

You have already been using prototypes without knowing it!

Consider arrays:
```javascript
const numbers = [10, 20, 30];

numbers.push(40);

console.log(numbers);
Output:
[10, 20, 30, 40]
```

Where did push() come from?

You didn't create it.

JavaScript provides an object called:

```javascript
Array.prototype
```

The array can access methods such as:
- push()
- pop()
- map()
- filter()
- forEach()
- find()
These methods are available through the array's prototype chain.

Similarly:
Data type	        Prototype
Array	            Array.prototype
String	            String.prototype
Number	            Number.prototype
Function	        Function.prototype
Object	            Object.prototype
Example:
```javascript
const numbers = [10, 20, 30];

console.log(
    Object.getPrototypeOf(numbers) === Array.prototype
);
Output:
true
```
This is why you can use map(), filter(), and other array methods without defining them yourself.

# 10. What is the relationship between Prototype and Class?
Remember that we discussed syntactic sugar?

Now this concept will become clearer.

JavaScript introduced the class syntax to provide a cleaner way of working with constructor functions and prototypes.

Consider this:

Traditional constructor function:

```javascript
function User(name) {
    this.name = name;
}

User.prototype.greet = function() {
    console.log("Hello " + this.name);
};

const user1 = new User("Utsav");

user1.greet();
```

Modern class syntax:

```javascript
class User {

    constructor(name) {
        this.name = name;
    }

    greet() {
        console.log("Hello " + this.name);
    }

}

const user1 = new User("Utsav");

user1.greet();
```

Both use JavaScript's prototype-based inheritance.

In the class version, the greet() method is placed on User.prototype, not separately on every instance.

You can verify it:
```javascript
console.log(
    Object.hasOwn(User.prototype, "greet")
);
Output:
true
```

This is why JavaScript classes are described as syntactic sugar over its prototype-based inheritance system.

One important clarification: classes also introduce some additional rules and behavior, such as mandatory new when calling a class constructor and stricter method semantics. They are not simply textually identical to constructor functions.


# 11. Three things you should never confuse
This is the most important revision section.
Concept	        Meaning
Object	        A collection of properties and methods
Prototype	    Another object from which an object can inherit
Prototype Chain	The chain JavaScript follows to find properties and methods


And remember these three expressions:
User.prototype:- The prototype object associated with the constructor function.
user1.__proto__:- A legacy way to access the prototype of user1.
Object.getPrototypeOf(user1):- The modern recommended way to get the prototype of user1.

Also remember:
```javascript
User.prototype === Object.getPrototypeOf(user1);
```
This evaluates to true when user1 was created using new User() and its prototype hasn't subsequently been changed.

# 12. Check your understanding with this practical example
Read this code carefully:

```javascript
function Student(name, branch) {

    this.name = name;
    this.branch = branch;

}

Student.prototype.college = "JUT";

Student.prototype.introduce = function() {

    console.log(
        `I am ${this.name} from ${this.branch}`
    );

};

const student1 = new Student("Utsav", "CSE");

const student2 = new Student("Rahul", "ECE");

console.log(student1.name);
console.log(student2.name);

console.log(student1.college);
console.log(student2.college);

student1.introduce();
student2.introduce();
Output:
Utsav
Rahul
JUT
JUT
I am Utsav from CSE
I am Rahul from ECE

```
