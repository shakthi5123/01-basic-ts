"use strict";
// functions in Typescript
// Basic function with types
function add(a, b) {
    return a + b;
}
// Optional parameters
function greet(name, greeting) {
    if (greeting) {
        return `${greeting}, ${name}!`;
    }
    return `Hello ${name}!`;
}
