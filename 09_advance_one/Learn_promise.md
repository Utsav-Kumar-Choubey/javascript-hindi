JavaScript Promises – From Zero to Advanced Understanding

### 1. First, understand the problem: Synchronous vs Asynchronous JavaScript

Before understanding Promises, you must understand two words:
- Synchronous
- Asynchronous

A. Synchronous JavaScript
Synchronous means JavaScript executes code one line at a time, in order.

The next line waits until the previous line has finished executing.

Example:

```javascript
console.log("First");
console.log("Second");
console.log("Third");

Output:
First
Second
Third

```
This is straightforward.
JavaScript executes the first statement, then the second, then the third.

B. Asynchronous JavaScript
Now imagine you are downloading a file from a server.

Downloading might take 2 seconds, 5 seconds, or even 10 seconds.

Should JavaScript stop executing all other code until the download finishes?

No!

That would make websites slow and unresponsive.

Instead, JavaScript starts the operation and continues executing other code. When the operation finishes, JavaScript handles its result.

```javascript
Example:
console.log("First");

setTimeout(() => {
    console.log("Second");
}, 2000);

console.log("Third");
Output:
First
Third
Second

```
Why?
1. JavaScript prints First.
2. It schedules a timer for 2 seconds.
3. It doesn't wait for the timer. It prints Third.
4. After 2 seconds, the callback executes and prints Second.
This is asynchronous programming.

### 2. Why do we need Promises?
Let's understand the actual problem.

Suppose you want to get user data from a server.

You might write:

```javascript
console.log("Request started");

setTimeout(() => {
    console.log("User data received");
}, 2000);

console.log("Next task");
``` 

This works, but imagine a bigger application.

You have to:
- Send an API request.
- Wait for the response.
- Process the response.
- Handle errors if the request fails.
Earlier, developers used callback functions to handle asynchronous operations.
The callback approach

```javascript
function getUser(callback) {

    setTimeout(() => {

        const user = {
            name: "Utsav",
            age: 21
        };

        callback(user);

    }, 2000);

}

getUser(function(user) {

    console.log(user);

});

```

Here is what happens:
1. getUser() starts.
2. It schedules an asynchronous operation.
3. After 2 seconds, the user object is created.
4. The callback function is called with that object.
5. The callback receives and prints the data.
This approach works.

But what happens when we have multiple dependent asynchronous operations?

For example:
1. Get user details.
2. Using the user ID, get their orders.
3. Using the order ID, get payment details.
4. Finally, display everything.

With callbacks, we might end up with something like this:

```javascript
getUser(function(user) {

    getOrders(user.id, function(orders) {

        getPayment(orders[0].id, function(payment) {

            console.log(payment);

        });

    });

});
```

This is called Callback Hell or the Pyramid of Doom.

The code becomes deeply nested and difficult to read, maintain, and handle errors in.

Problem
 Callback Hell.

Solution: Promises!

Promises were introduced in JavaScript to provide a more structured way of handling asynchronous operations.

### 3. What exactly is a Promise?
A Promise is a JavaScript object that represents the eventual result of an asynchronous operation.

In simple language:

A Promise is an object that represents a task that is currently happening and promises to give you either:
- A successful result (data).
- An error (failure).
These are the three states of a Promise.


### 4. Three states of a Promise
Every Promise has three possible states.
State	            Meaning
Pending	            Operation is still in progress.
Fulfilled	        Operation completed successfully.
Rejected	        Operation failed.

Important rules:
i). A Promise starts in the pending state.
ii). It can change from pending to fulfilled.
iii). It can change from pending to rejected.
iv). Once fulfilled or rejected, it cannot change its state again.

Fulfilled and rejected are collectively called settled states.

For example:
```javascript
const promise = new Promise((resolve, reject) => {

    // Asynchronous operation

});
```

Here, we have created a Promise.

Currently, it is pending because neither resolve() nor reject() has been called.

Now let's understand how to create and use a Promise.

### 5. How to create a Promise?
JavaScript provides a built-in constructor called Promise.

Its syntax:
```javascript
const promise = new Promise((resolve, reject) => {

    // Your task

});
```

Let's understand each part.

A. new Promise()

It creates a new Promise object.

B. resolve

It is a function used to fulfill the Promise when the operation succeeds.

C. reject

It is a function used to reject the Promise when the operation fails.

D. Executor function

The function passed inside new Promise() is called the executor function.

It receives two arguments:
(resolve, reject)
One very important thing: the executor function runs immediately and synchronously when the Promise is constructed.

Let's create our first practical Promise.

Example 1: Successful Promise
```javascript
const myPromise = new Promise((resolve, reject) => {

    resolve("Task completed successfully!");

});
```

What happened here?
i). We created a Promise.
ii). The Promise initially started as pending.
iii). We called resolve().
iv). The Promise became fulfilled.
v). The value "Task completed successfully!" became its fulfillment value.

But where can we see this value?
For that, we use .then().

### 6. What is .then()?
The .then() method is used to handle the successful result of a Promise.

Example:
```javascript
const myPromise = new Promise((resolve, reject) => {

    resolve("Task completed successfully!");

});

myPromise.then((result) => {

    console.log(result);

});

Output:
Task completed successfully!
```

For example:
```javascript
myPromise.then((data) => {
    console.log(data);
});
```
The important thing is:

Whatever value you pass inside resolve() becomes the value received by the success callback in .then().

### 7. What is .catch()?
What if our asynchronous operation fails?

For example, we try to download some data, but the server is unavailable.

We use reject() to reject a Promise.

And we use .catch() to handle that failure.

Example:
```javascript
const myPromise = new Promise((resolve, reject) => {

    reject("Something went wrong!");

});

myPromise.catch((error) => {

    console.log(error);

});
Output:
Something went wrong!
```

Understand the difference:
Method	        Purpose
resolve()	    Marks Promise as fulfilled
reject()	    Marks Promise as rejected
.then()	        Handles fulfillment
.catch()	    Handles rejection

Remember: resolve() and reject() are used while creating or controlling a Promise. .then() and .catch() are used to handle its outcome.

### 8. What is .finally()?
Sometimes you want to execute some code regardless of whether the Promise succeeds or fails.

For example, suppose you are downloading user information.

While downloading, you display:

Loading...

When the operation finishes, you want to hide the loading message.

It doesn't matter whether the request succeeded or failed. You want to hide the loading message in both situations.

That's where .finally() is useful.

Example:
```javascript
const myPromise = new Promise((resolve, reject) => {

    resolve("Data received!");

});

myPromise
    .then((result) => {
        console.log(result);
    })
    .catch((error) => {
        console.log(error);
    })
    .finally(() => {
        console.log("Operation finished");
    });
Output:
Data received!
Operation finished
```

If the Promise were rejected, .catch() would handle the error, but .finally() would still execute.
Method	When does it execute?
.then()	        On fulfillment
.catch()	    On rejection
.finally()	    After settlement, either way
.finally()      normally does not receive the fulfillment value or rejection reason as an argument.

### 9. Let's understand a complete real-life example
Now let's create a Promise that simulates fetching user data from a server.

We will use setTimeout() to simulate the server taking 2 seconds to respond.
```javascript
const getUser = new Promise((resolve, reject) => {

    console.log("Request started...");

    setTimeout(() => {

        const success = true;

        if (success) {

            resolve({
                id: 1,
                name: "Utsav",
                branch: "CSE"
            });

        } else {

            reject("Failed to fetch user data");

        }

    }, 2000);

});

getUser
    .then((user) => {

        console.log("User received:");
        console.log(user);

    })
    .catch((error) => {

        console.log(error);

    })
    .finally(() => {

        console.log("Request completed");

    });

Output after approximately 2 seconds:
Request started...

User received:

{
    id: 1,
    name: "Utsav",
    branch: "CSE"
}

Request completed
```

Let's understand the execution:
i). JavaScript creates the Promise.
ii). The executor function runs immediately.
iii). "Request started..." is printed.
iv). setTimeout() schedules the operation.
v). JavaScript continues executing without waiting.
vi). After 2 seconds, the timer callback runs.
vii). Since success is true, resolve() is called.
viii). The Promise becomes fulfilled.
ix). The .then() callback executes.
x). Finally, .finally() executes.
If success were false, reject() would be called, and .catch() would execute instead.

This is the fundamental working of Promises.

### 10. Promise Chaining – The most important concept
Now we are reaching a very important concept.

Suppose you have three operations:
1. Get user details.
2. Get that user's orders.
3. Get payment details for an order.
The second operation depends on the first, and the third depends on the second.

How do we manage this?

We use Promise Chaining.

Promise chaining means connecting multiple .then() methods so that one asynchronous operation can depend on the result of the previous operation.
Example
```javascript
const getUser = () => {

    return new Promise((resolve) => {

        setTimeout(() => {
            resolve({ id: 101, name: "Utsav" });
        }, 1000);

    });

};

const getOrders = (userId) => {

    return new Promise((resolve) => {

        setTimeout(() => {
            resolve(["Laptop", "Mobile"]);
        }, 1000);

    });

};

const getPayment = (orders) => {

    return new Promise((resolve) => {

        setTimeout(() => {
            resolve("Payment successful for " + orders[0]);
        }, 1000);

    });

};
Now let's connect them:
getUser()

    .then((user) => {

        console.log(user);

        return getOrders(user.id);

    })

    .then((orders) => {

        console.log(orders);

        return getPayment(orders);

    })

    .then((payment) => {

        console.log(payment);

    })

    .catch((error) => {

        console.log(error);

    });
Output:
{ id: 101, name: "Utsav" }

["Laptop", "Mobile"]

Payment successful for Laptop
``` 

Each operation takes approximately one second, so the complete chain takes approximately three seconds.
But how does chaining actually work?
Let's break down the most important line:
```javascript
.then((user) => {

    return getOrders(user.id);

})
```

There are three important things happening here:

i). The previous Promise fulfills, so .then() executes.

ii). The user parameter receives the previous Promise's result.

iii). We return another Promise using getOrders(user.id).

Now the next .then() waits for that returned Promise to settle.

This is the magic of Promise chaining.

One golden rule of Promise chaining

Always remember:

Whatever you return from a .then() callback becomes the result of the next Promise in the chain.

There are two important situations:
```javascript
// Returning a normal value
.then((data) => {
    return data.name;
})
```
The next .then() receives the returned name.
```javascript
// Returning another Promise
.then((data) => {
    return getOrders(data.id);
})
```

The next .then() waits for that Promise and receives its fulfilled value.

If you don't explicitly return anything, the next .then() receives undefined.

This is one of the most common mistakes beginners make.

### 11. How does error handling work in Promise chaining?
One major advantage of Promises is that we can handle errors in one place.

Consider this:
```javascript
getUser()

    .then((user) => {

        return getOrders(user.id);

    })

    .then((orders) => {

        return getPayment(orders);

    })

    .then((payment) => {

        console.log(payment);

    })

    .catch((error) => {

        console.log("Error:", error);

    });
```

Suppose getOrders() fails.
What happens?
1. getUser() succeeds.
2. First .then() executes.
3. getOrders() rejects its Promise.
4. The remaining success callbacks are skipped.
5. Control moves to .catch().
6. The error is handled.
The .catch() at the end can handle rejections from any earlier Promise in the chain, provided they aren't handled before reaching it.

Also, if an error is thrown inside a .then() callback, the resulting Promise is rejected and can be handled by a later .catch().

Example:
```javascript
Promise.resolve("Hello")

    .then((data) => {

        throw new Error("Something failed");

    })

    .catch((error) => {

        console.log(error.message);

    });
Output:
Something failed
```
### 12. What happens internally? Understanding the Event Loop and Microtasks
Now let's understand something that separates basic knowledge from proper JavaScript understanding.

You already know that JavaScript does not block its execution while waiting for asynchronous operations.

But how does JavaScript decide when to execute .then()?

For that, we need to understand the Event Loop and Microtask Queue.

Consider this code:

```javascript
console.log("A");

const promise = new Promise((resolve) => {

    console.log("B");

    resolve();

});

promise.then(() => {

    console.log("C");

});

console.log("D");
```
What do you think the output will be?
Correct output
A
B
D
C
Why?

Let's understand step by step.

Step 1: JavaScript executes console.log("A").

Output: A

Step 2: The Promise is created. Its executor function runs immediately.

Output: B

Step 3: resolve() fulfills the Promise.

Step 4: The .then() callback becomes ready to execute, but it does not execute immediately. It is scheduled in the microtask queue.

Step 5: JavaScript continues executing synchronous code.

Output: D

Step 6: The current call stack becomes empty. JavaScript processes the microtask queue.

Output: C
Important concepts

Call Stack:- Executes JavaScript functions
Web APIs:- Browser facilities such as timers and networking
Callback Queue (Task Queue):- Holds callbacks for tasks such as timer callbacks
Microtask Queue:- 	Holds Promise reaction callbacks
Event Loop:- 	Coordinates when queued callbacks can execute

Very important: Promise callbacks (.then(), .catch(), .finally()) are scheduled as microtasks. Microtasks are processed after the current synchronous JavaScript execution finishes and before the next task is taken from the task queue.

This is why Promise callbacks execute before setTimeout(..., 0) callbacks in the usual case.

Example:
```javascript
console.log("Start");

setTimeout(() => {
    console.log("Timer");
}, 0);

Promise.resolve().then(() => {
    console.log("Promise");
});

console.log("End");
Output:
Start
End
Promise
Timer
```

Remember this output. It is a very common JavaScript interview question.


### 13. Important Promise methods you should know
JavaScript provides several static Promise methods.

Don't worry about memorizing all of them immediately. Understand what problem each one solves.

A. Promise.resolve()
Creates an already-fulfilled Promise with a given value.
```javascript
const p = Promise.resolve("Success!");

p.then((data) => {
    console.log(data);
});
Output:
Success!
``` 

B. Promise.reject()
Creates an already-rejected Promise.
```javascript
const p = Promise.reject("Something went wrong");
p.catch((error) => {
    console.log(error);
});
```

C. Promise.all()
Suppose you want to make three API requests, and you need all three results before proceeding.
You can use Promise.all().
```javascript
const p1 = Promise.resolve("User data");

const p2 = Promise.resolve("Product data");

const p3 = Promise.resolve("Order data");

Promise.all([p1, p2, p3])

    .then((results) => {

        console.log(results);

    })

    .catch((error) => {

        console.log(error);

    });
Output:
[
    "User data",
    "Product data",
    "Order data"
]
```

Important points:
- It waits until all Promises fulfill.
- It returns their results in the same order as the input array.
- If even one input Promise rejects, Promise.all() rejects immediately with that rejection reason. The other operations are not automatically cancelled.
Remember
 Use Promise.all() when all results are required.

D. Promise.allSettled()
What if you want the result of every operation, even if some operations fail?

Use Promise.allSettled().
```javascript
const p1 = Promise.resolve("User data");

const p2 = Promise.reject("Product API failed");

const p3 = Promise.resolve("Order data");

Promise.allSettled([p1, p2, p3])

    .then((results) => {

        console.log(results);

    });
```
It waits for all Promises to settle and gives you an outcome for each one.

Output (simplified):
[
    { status: "fulfilled", value: "User data" },

    { status: "rejected", reason: "Product API failed" },

    { status: "fulfilled", value: "Order data" }
]

E. Promise.race()
It returns the result of the first Promise that settles, whether fulfilled or rejected.
```javascript
const p1 = new Promise(resolve => {
    setTimeout(() => resolve("First"), 1000);
});

const p2 = new Promise(resolve => {
    setTimeout(() => resolve("Second"), 2000);
});

Promise.race([p1, p2])
    .then(result => console.log(result));
Output:
First
```
 
F. Promise.any()
It returns the first successfully fulfilled Promise.

It ignores rejections unless all the input Promises reject.
```javascript
const p1 = Promise.reject("Failed 1");

const p2 = Promise.resolve("Success 2");

const p3 = Promise.resolve("Success 3");

Promise.any([p1, p2, p3])
    .then(result => console.log(result));
Output:
Success 2
```

Quick comparison
Method	        What does it do?
Promise.all()	Waits for all to fulfill; rejects if one rejects
Promise.allSettled()	Waits for all to settle
Promise.race()	Returns the first settled result
Promise.any()	Returns the first fulfilled result

### 14. What is the relationship between Promise and Fetch API?
Now let's connect everything you have learned.

Remember when we discussed XMLHttpRequest?

Earlier, developers used callbacks to handle API responses.

Today, JavaScript provides the Fetch API, which returns a Promise.

For example:
 ```javascript
const promise = fetch("https://jsonplaceholder.typicode.com/users");

console.log(promise);
``` 
fetch() immediately returns a Promise.

That Promise eventually fulfills with a Response object when the response is available, or rejects if a network-level failure occurs.

Now we can use .then():
```javascript
fetch("https://jsonplaceholder.typicode.com/users")

    .then((response) => {

        return response.json();

    })

    .then((users) => {

        console.log(users);

    })

    .catch((error) => {

        console.log(error);

    });
``` 

Understand this carefully.

```javascript
First .then():
.then((response) => {
    return response.json();
})
```

The response is the HTTP Response object.

response.json() reads the response body and returns another Promise that fulfills with the parsed JavaScript data.

Second .then():
```javascript
.then((users) => {
    console.log(users);
})
```

It receives the actual JavaScript array of users.

.catch():

Handles errors such as network failures and errors thrown while processing the response.

One important detail: Fetch does not automatically reject for HTTP errors such as 404 or 500. You should check response.ok.

A better version:

```javascript
fetch("https://jsonplaceholder.typicode.com/users")

    .then((response) => {

        if (!response.ok) {
            throw new Error("HTTP error: " + response.status);
        }

        return response.json();

    })

    .then((users) => {

        console.log(users);

    })

    .catch((error) => {

        console.log(error.message);

    });
```

This is how Promises are used in real-world API requests.

### 15. What is the relationship between Promises and async/await?
You might be thinking:

If we already have .then() and .catch(), why do we need async/await?

Because sometimes Promise chains become lengthy.

JavaScript introduced async/await to make asynchronous code easier to read.

Important: Async/await does not replace Promises. It is a cleaner way of working with Promises.

Let's compare.
Using Promise chaining

```javascript
function getUsers() {

    fetch("https://jsonplaceholder.typicode.com/users")

        .then(response => response.json())

        .then(data => {
            console.log(data);
        })

        .catch(error => {
            console.log(error);
        });

}

getUsers();
```

Using async/await
```javascript
async function getUsers() {

    try {

        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        const data = await response.json();

        console.log(data);

    } catch (error) {

        console.log(error);

    }

}

getUsers();
```

Notice the difference.
- async makes a function return a Promise.
- await pauses the execution of that async function until the Promise settles.
- try/catch handles errors.

The important point is that await does not block the entire JavaScript thread. Other JavaScript code can continue executing.

We'll study async/await separately after you become comfortable with Promises.

### 16. Five common mistakes beginners make
These are worth remembering.

Mistake 1: Thinking .then() executes immediately.

Wrong understanding:
Promise.resolve("Hello");

console.log("Done");
The Promise's fulfillment reaction runs asynchronously as a microtask, not immediately during the current synchronous execution.

Mistake 2: Forgetting to return a Promise in a chain.

Incorrect:
getUser().then((user) => {
    getOrders(user.id);
});
Correct:
getUser().then((user) => {
    return getOrders(user.id);
});
Without return, the next .then() doesn't wait for the getOrders() Promise.

Mistake 3: Thinking resolve() and .then() are the same.

They are different.
- resolve() fulfills a Promise.
- .then() handles its fulfillment.
Mistake 4: Thinking a rejected Promise always crashes the application.

Not necessarily. You can handle rejection with .catch() or try/catch when using async/await.

Mistake 5: Thinking a Promise can change from fulfilled to rejected.

No. Once settled, its state cannot change.

### 17. Final revision sheet – Everything in one place
Keep this as your mental summary.
JavaScript Promise Cheat Sheet
Definition

A Promise is an object representing the eventual success or failure of an asynchronous operation.
Three states
- Pending – Still waiting.
- Fulfilled – Successfully completed.
- Rejected – Failed.
Creating a Promise
```javascript
const p = new Promise((resolve, reject) => {
    resolve("Success");
});
```
Important methods :- 
Method	            Purpose
resolve()	        Fulfill
reject()	        Reject
.then()	            Handle success
.catch()	        Handle errors
.finally()	        Execute after settlement

Promise chaining
```javascript
getData()
    .then(data => {
        return processData(data);
    })
    .then(result => {
        console.log(result);
    })
    .catch(error => {
        console.log(error);
    });
```

Static methods
- Promise.all()
- Promise.allSettled()
- Promise.race()
- Promise.any()
- Promise.resolve()
- Promise.reject()

Execution order
- Synchronous code executes first.
- Promise callbacks execute as microtasks.
- Timer callbacks execute as tasks.
