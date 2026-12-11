### JavaScript call() Method – Simple Explanation
First, understand one thing:

The call() method allows you to call a function and manually decide what this should refer to.

Let's understand it with a simple example.

# 1. First, understand this

```javascript
const user = {
    name: "Utsav",

    greet: function() {
        console.log("Hello " + this.name);
    }
};

user.greet();


Output:
Hello Utsav
```


Here, this refers to the object that calls the method, which is user.

So:
``` javascript
this.name
```


means:
``` javascript
user.name
```


# 2. What is the problem that call() solves?
Suppose you have two objects:

``` javascript
const user1 = {
    name: "Utsav"
};

const user2 = {
    name: "Rahul"
};

function greet() {
    console.log("Hello " + this.name);
}
```

Now, greet() is a normal function, not a method belonging to either object.

We want to use the same function for both objects.

Can we do that?

Yes! Using call().
# 3. How does call() work?
Syntax:
``` javascript
functionName.call(thisValue, argument1, argument2);
```

Example:
``` javascript
greet.call(user1);
greet.call(user2);

Output:
Hello Utsav
Hello Rahul
```

Understand the flow
greet()

A single reusable function

greet.call(user1)

this = user1

Hello Utsav

greet.call(user2)

this = user2

Hello Rahul


The important thing: call() lets you borrow a function and decide which object will be its this.
4. What about parameters in call()?
Suppose your function accepts arguments:
function introduce(city, country) {

    console.log(
        `I am ${this.name} from ${city}, ${country}`
    );

}

const user1 = {
    name: "Utsav"
};


Now:
introduce.call(user1, "Jamshedpur", "India");


Output:
I am Utsav from Jamshedpur, India


Understand the arguments:
introduce.call(user1, "Jamshedpur", "India");


Argument	Meaning
user1	Value of this
"Jamshedpur"	First function argument
"India"	Second function argument

Notice that the first argument of call() is always the this value. The remaining arguments are passed individually to the function.
5. Why is call() useful? Constructor function example
You will frequently see call() used in JavaScript inheritance.
function Person(name, age) {
    this.name = name;
    this.age = age;
}

function Student(name, age, branch) {

    Person.call(this, name, age);

    this.branch = branch;

}

const s1 = new Student("Utsav", 21, "CSE");

console.log(s1);


Output:
{
    name: "Utsav",
    age: 21,
    branch: "CSE"
}


Why does this work?
- Person.call(this, name, age) executes the Person constructor.
- It sets this to the current Student object.
- Therefore, name and age are initialized on the Student object.
- Then branch is added.
This is a classic use of call() in constructor function inheritance.

Important: call() borrows the constructor's execution; it does not establish prototype inheritance by itself.

6. Difference between call(), apply() and bind()
Just remember this small table:
Method	What it does
call()	Calls function immediately; arguments individually
apply()	Calls function immediately; arguments as an array
bind()	Returns a new function with fixed this; doesn't call immediately

Example:
greet.call(user1);

greet.apply(user1);

const newGreet = greet.bind(user1);
newGreet();


Remember this forever
call() = Borrow a function
You have one function and multiple objects.

You can use the same function for different objects by changing the value of this.
greet.call(user1);
greet.call(user2);


Same function, different this.

One-line definition for interviews:

The call() method invokes a function with a specified this value and accepts the function's arguments individually.

That's it! Understand this example properly, and you have the foundation of call().