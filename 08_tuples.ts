// It is special type of array where length, type and order is fixed
// ‼️ Note : Array methods like push(), unshift(), etc... method can't catch a tuple type

// 🎈 Example 1 :

// let tuple : [string, number, boolean]

// tuple = ["ankit", 22, false]                     // ✅ Valid
// tuple = ["ankit", 22, false, 123]                // ❌ Length is fixed
// tuple = ["ankit", 22, 123]                       // ❌ Type is fixed
// tuple = ["ankit", false, 22]                     // ❌ Order is fixed

// 🎈 Example 2 :

// type tuple = [string, number, boolean]

// let arr : tuple = ["ankit", 22, false]   
// let arr2 : tuple = ["ankit", 22, 123]               // ❌ Type is fixed
