// Ex - 1
function outer() {
  let name = "JavaScript";

  function inner() {
    console.log(name);
  }

  return inner;
}

const result = outer();

result(); // JavaScript



// Ex - 2
function outer() {
  const a = 10;

  function inner() {
    const b = 20;
    console.log(a); // 10
  }

  inner();

  console.log(b); // ReferenceError
}

outer();