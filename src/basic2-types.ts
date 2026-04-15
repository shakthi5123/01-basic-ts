// ==========================
// BASIC TYPES 
// ==========================

let username: string = "shakthi";
let age: number = 21;
let isAdmin: boolean = true;

let numbers: number[] = [1, 2, 3, 4, 5];
let names: string[] = ["shakthi", "mukesh", "vignesh"];

let person: [string, number] = ["shakthi", 21];

enum Color {
  Red,
  Green,
  Blue,
}

let favoriteColor: Color = Color.Blue;

let randomValue: any = 10;
randomValue = "Shakthi";
randomValue = true;

let userInput: unknown;
userInput = 5;
userInput = "shakthi";

function subscribe(message: string): void {
  console.log(message);
}

let nullValue: null = null;
let undefinedValue: undefined = undefined;

// ==========================
//  CLEAN USER SYSTEM
// ==========================

// Role type
type Role = "admin" | "user" | "staff";

// Single User interface (ONLY ONE)
interface User {
  name: string;
  age: number;
  role: Role;
  phone?: string; // optional
}

// Users
const user1: User = {
  name: "shakthi",
  age: 21,
  role: "admin",
};

const user2: User = {
  name: "Mukesh",
  age: 27,
  role: "user",
};

const user3: User = {
  name: "Vignesh",
  age: 21,
  role: "staff",
};

const users: User[] = [user1, user2, user3];

// ==========================
// FUNCTION (FIXED)
// ==========================

function getAdmins(users: User[]): User[] {
  return users.filter((user) => user.role === "admin");
}

// Test
console.log(getAdmins(users));