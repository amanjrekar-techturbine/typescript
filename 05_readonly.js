"use strict";
// the readonly keyword is used to prevent reassignment of a property after it is initialized
// Use Cases : IDs, creation timestamps
// to enforces immutability
Object.defineProperty(exports, "__esModule", { value: true });
var u1 = {
    id: 101,
    name: "Ankit"
};
// u1.name = "Sahil"               // ✅ This will work
// u1.id = 102                 // ❌ This will throw an error as it is readonly
console.log(u1);
console.log(u1.id);
console.log(u1.name);
