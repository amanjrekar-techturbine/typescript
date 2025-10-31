// a union type allows a variable or parameter to hold multiple possible types

// 🎈 Example 1 :

// let val : number | string;

// val = "Ankit"                   // ✅ Acceptable
// val = 22                        // ✅ Acceptable
// // val = true                   // ❌ Not Acceptable

// 🎈 Example 2 : Using with type keyword

// type state = "success" | "failed" | "in-process"

// let transactionState : state;

// transactionState = "failed"
// transactionState = "success"

// 🎈 Example 3 : With Array

let arr : number[] = [1, 2, 3, 4, 5] 
let arr2 : string[] = ["1", "2", "3", "4"]
let arr3 : (number | string)[] = [1, 2, 3, 4, "5", "6"]         // Accepts both number and string values


export {}