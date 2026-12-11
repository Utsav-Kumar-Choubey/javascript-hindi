### JavaScript bind() Method – Understand It Once and Remember

First, remember this one sentence:

The bind() method creates a new function in which the value of this is permanently set to the object you provide.

Unlike call() and apply(), bind() does not execute the function immediately.

Let's understand why we need it.

# 1. First, understand the problem
Suppose we have this object:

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

Everything works fine.

But what if we take the function out of the object?
```javascript
const greetFunction = user.greet;

greetFunction();
```

Output (in strict mode):
Hello undefined

Why?

Because now we are calling the function independently, not as user.greet().

So this is no longer referring to user.

Problem: How can we make sure that this always refers to user, even when we call the function separately?

Solution: bind().

# 2. How does bind() solve this problem?
```javascript
const user = {
    name: "Utsav",

    greet: function() {
        console.log("Hello " + this.name);
    }
};

const greetFunction = user.greet.bind(user);

greetFunction();
```
Output:
Hello Utsav


Why?

Because:
```javascript
user.greet.bind(user);
```

Creates a new function where this is permanently bound to the user object.

# 3. Difference between call(), apply() and bind()
This is the most important comparison.

Suppose:
```javascript
const user = {
    name: "Utsav"
};

function greet(city) {
    console.log(this.name + " from " + city);
}
```

A. call()
```javascript
greet.call(user, "Jamshedpur");
```

Output:
Utsav from Jamshedpur

- Sets this to user.
- Executes the function immediately.
- Passes arguments individually.

B. apply()
```javascript
greet.apply(user, ["Jamshedpur"]);
```
Output:
Utsav from Jamshedpur

- Sets this to user.
- Executes the function immediately.
- Passes arguments as an array.

C. bind()

```javascript
const newGreet = greet.bind(user, "Jamshedpur");

newGreet();
```

Output: `Utsav from Jamshedpur`

- Sets this to user.
- Does not execute the function immediately.
- Returns a new function.

| Feature | call() | apply | bind()
|---|---|---|---|
| Sets this | Yes | Yes | Yes | 
| Executes immediately | Yes | Yes | No |
| Arguments | Individually | Array | Individually |


Remember:
- call() = Call now.
- apply() = Call now with an array of arguments.
- bind() = Create a function for later.

# 4. Where was bind() used in early JavaScript?
This is where bind() becomes particularly interesting.

Before modern React features and modern JavaScript patterns became common, developers frequently used bind() in event handling and callback functions.

Let's understand two important examples.

A. In JavaScript event handling
Suppose you have a button:

```html
<button id="btn">Click Me</button>
```
And JavaScript:
```javascript
const user = {
    name: "Utsav",

    handleClick: function() {
        console.log("Hello " + this.name);
    }
};

const button = document.getElementById("btn");

button.addEventListener("click", user.handleClick);
```

You might expect:
Hello Utsav
But that is not what happens!

Why?

Because when an event listener invokes a normal function, this generally refers to the element on which the event listener is registered.

Here, this refers to the button, not the user object.

So:
```javascript
this.name
```

doesn't give you "Utsav".

Solution using bind():

```javascript
button.addEventListener(
    "click",
    user.handleClick.bind(user)
);
```

Now when you click the button:
Hello Utsav
Why?

Because we have explicitly bound this to the user object.

This is one of the practical uses of bind().

B. In old React class components
This is another very important historical use.

Earlier, React developers commonly used class components.

Example:
```javascript
class App extends React.Component {

    constructor(props) {

        super(props);

        this.state = {
            count: 0
        };

        this.handleClick = this.handleClick.bind(this);

    }

    handleClick() {

        this.setState({
            count: this.state.count + 1
        });

    }

    render() {

        return (
            <button onClick={this.handleClick}>
                Click Me
            </button>
        );

    }

}
```

Let's understand this important line:
```javascript
this.handleClick = this.handleClick.bind(this);
```

Why did React developers write it?

Because when a class method is passed as an event handler, it does not automatically retain the component instance as its this.

Without binding, this inside handleClick() might be undefined.

By writing:
```javascript
this.handleClick.bind(this);
```

we create a new function whose this always refers to the current React component instance.

Then:
```javascript
this.setState()
```

# 5. Do we still use bind() in modern React?
Yes, but much less frequently.

Today, React developers commonly use functional components and Hooks instead of class components.

Example:
```javascript
function App() {

    const [count, setCount] = React.useState(0);

    function handleClick() {
        setCount(count + 1);
    }

    return (
        <button onClick={handleClick}>
            Click Me
        </button>
    );

}
```

Here, we don't need bind().

Why?

Because we aren't using a class method that needs its this bound to a component instance.

Modern React generally uses functional components, Hooks, and JavaScript closures.

# 6. One more useful feature: bind() can also preset arguments
This is called partial application.

Example:
```javascript
function multiply(a, b) {
    return a * b;
}

const double = multiply.bind(null, 2);

console.log(double(5));
```
`Output:10`
Why?

```javascript
multiply.bind(null, 2);
```
- null is supplied as the this value (irrelevant here because the function doesn't use this).
- 2 is supplied as the first argument.
So when you call:
```javascript
double(5);
```

It is equivalent to:
```javascript
multiply(2, 5);
```
Output = 10.

This is useful when you want to create reusable functions with some arguments already fixed.

