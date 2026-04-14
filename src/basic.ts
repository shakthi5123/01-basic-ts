let message = "Hello, TypeScript!";
console.log(message);

let messageTs: string = "Hello, TypeScript!";
console.log(messageTs);

// 3 main types in typescript string, number, boolean 

let num: number = 42;
let myname: string = "Shakthi";
let isStudent: boolean = true

console.log(num, myname, isStudent)

// FIRST MINI PROJECT Build: Calculator

// addition
function add(a: number, b: number): number {
   return a + b;
}

console.log(add(6,4));

// subtraction
function subtract(a: number, b: number): number {
   return a - b;
}
console.log(subtract(6,4));

function multiply(a: number, b: number): number {
   return a * b;
}
console.log(multiply(6,4))

function divide(a: number, b: number): number {
   if (b === 0) {
      console.log("cannot divide by zero")
      return 0
   }
   return a/b 
}

console.log(divide(5, 0))