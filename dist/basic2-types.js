"use strict";
// ==========================
// BASIC TYPES 
// ==========================
let username = "shakthi";
let age = 21;
let isAdmin = true;
let numbers = [1, 2, 3, 4, 5];
let names = ["shakthi", "mukesh", "vignesh"];
let person = ["shakthi", 21];
var Color;
(function (Color) {
    Color[Color["Red"] = 0] = "Red";
    Color[Color["Green"] = 1] = "Green";
    Color[Color["Blue"] = 2] = "Blue";
})(Color || (Color = {}));
let favoriteColor = Color.Blue;
let randomValue = 10;
randomValue = "Shakthi";
randomValue = true;
let userInput;
userInput = 5;
userInput = "shakthi";
function subscribe(message) {
    console.log(message);
}
let nullValue = null;
let undefinedValue = undefined;
// Users
const user1 = {
    name: "shakthi",
    age: 21,
    role: "admin",
};
const user2 = {
    name: "Mukesh",
    age: 27,
    role: "user",
};
const user3 = {
    name: "Vignesh",
    age: 21,
    role: "staff",
};
const users = [user1, user2, user3];
// ==========================
// FUNCTION (FIXED)
// ==========================
function getAdmins(users) {
    return users.filter((user) => user.role === "admin");
}
// Test
console.log(getAdmins(users));
