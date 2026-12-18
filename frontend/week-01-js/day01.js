let a = 10;
let b = a; // copies the values
console.log(a);

const o1 = { n: 1 };
const o2 = o1; // same object two copies
o2.n = 2;

console.log(o1.n);

// Primitive values are copied by value
// Objects are copied by reference
// When you copy an object, you are copying the reference to that object, not the actual object itself. Therefore, if you modify the object through one reference, it will affect all references to that object.
// In contrast, when you copy a primitive value, you are creating a new copy of that value, and modifying one copy does not affect the other.
// In summary, primitive values are copied by value, while objects are copied by reference.
// const stops reassignment, not changes inside an object: eg

const user = { name: "John" };
user.name = "Jane"; // This is allowed, as we are modifying the object, not reassigning the variable

console.log(user.name); // Output: Jane

// However, if we try to reassign the user variable, it will throw an error
//user = { name: "Doe" }; // This will throw an error because user is a const "TypeError: Assignment to constant variable."

// => Scope

const site = "global";

function outer() {
  const team = "outer";
  if (true) {
    const block = "inner";
    console.log(site, team, block); // Output: global outer inner
  }
  //console.log(block); // Output: ReferenceError: block is not defined
}

// => Hoisting
/*
Before running code, JavaScript registers declarations in each scope. This is called hoisting.
Function declarations are hoisted fully: you can call them before the line they're written on.
var is hoisted and set to undefined.
let and const are hoisted but not initialised. Using them before their line throws a ReferenceError. The gap between the start of the scope and that line is the temporal dead zone (TDZ).
*/
sayHello(); // Output: Hello!

function sayHello() {
  console.log("Hello!");
}

//console.log(x); // Output: ReferenceError: Cannot access 'x' before initialization
let x = 5;

//console.log(y); // Output: ReferenceError: Cannot access 'y' before initialization
const y = 10;

//console.log(z); // Output: undefined
var z = 15;

for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log("var", i), 0);
}
for (let j = 0; j < 3; j++) {
  setTimeout(() => console.log("let", j), 0);
}
