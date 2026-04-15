// 1. Basic Types in TypeScript

let username: string = "shakthi";
let age: number = 21; 
let isAdmin: boolean = true;

// Arrays 
let numbers: number[] = [1, 2, 3, 4, 5]
let names: string[] = ["shakthi", "mukesh", "vignesh"]

 
// tuples
let person: [string, number] = ["shakthi", 21]

// Enums
enum Color {
   Red,
   Green,
   Blue
}

let favoriteColor: Color = Color.Blue;


// Any (mostily avoid it using use it when necessary)

let randomValue: any = 10;
randomValue = "Shakthi"
randomValue = true

// A better option then any is unknow 
let userInput: unknown;
userInput = 5
userInput = "shakthi"


// void is used for function that do not return anything 
function subscribe(message: string ): void {
   console.log(message);
}

// null and undefined 
let nullValue: null = null;
let undefinedValue: undefined = undefined





//  1. Basic Object in TypeScript
let user: { name: string; age: number } = {
   name: "shakthi",
   age: 21,
}

// Problem with this approach
// This is not reusable
//  If you have 10 users → you repeat code

// so the solution for this is interfaces 

interface User {
   name: string;
   age: number;
}

// now use it how many times you want 

const user1: User = {
   name: "shakthi",
   age: 21
}

const user2: User = {
   name: "Mukesh",
   age: 27
}

// This is Clean + reusable

// what is 3. Optional Properties
interface User {
   name: string;
   age: number;
   phone?: string; // optional property
}

// ? = optional
const user3: User = {
   name: "Vignesh",
   age: 21
   // over here phone is optional so we can skip it 
}

const user4: User = {
   name: "Karthik",
   age: 24,
   phone: "1234567890" // we can also add it if we want
}

//  4. Union Types (Real-world usage)

type Role = "admin" | "user"

interface User {
   name: string;
   age: number;
   role: Role; // role can only be "admin" or "user"
}

// 5. Array of Objects
// const users: User[] = [
//   { name: "Sakthi", age: 21, role: "admin" },
//   { name: "Rahul", age: 25, role: "user" }
// ]


//  MINI PROJECT
// Project: User Management System

type hRole = "admin" | "staff"

interface User {
   name: string;
   age: number;
   hrole: hRole;
}

const huser5: User = {
   name: "muthuraj",
   age: 22,
   hrole: "admin"
}

const huser6: User = {
   name: "pandi",
   age: 24,
   hrole: "admin"
}

const huser7: User = {
   name: "Shakthivel",
   age: 25,
   hrole: "admin"
}

const husers: User[] = [huser5, huser6, huser7]

function getAdmins(users: User[]): User[] {
   return husers.filter(user => user.hrole === "admin")
}




