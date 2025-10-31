"use strict";
// 🎈 Example 1 : 'any' type
Object.defineProperty(exports, "__esModule", { value: true });
// If TS cant predict the type of variable , it set the type as 'any'. Means any type of value can be assigned
// let hero;
// function getHero(){
//     return "Hii guys"
// }
// hero = getHero()
// 🎈 Example 2 :
// function addTwoNumbers(num1: number){            // If type is not assigned, it will be of type 'any'
//     num1.toUpperCase()
//     return 5 + num1
// }
// addTwoNumbers(5)
// 🎈 Example 3 : Assigning argument type
// ❌ This is wrong but still it doesnt show any error
// function userLogin(username, password, isAlreadyLoggedIn){
//     return "Login Successful!"
// }
// console.log(userLogin(1, 2, 3))
// ✅ This is correct
// function userLogin(username: string, password: string, isAlreadyLoggedIn: number){
//     return "Login Successful!"
// }
// console.log(userLogin(1, 2, 3)) // This will throw an error
// 🎈 Example 4 : Assigning return type
// ❌ This is wrong but still works
// function addTwoNumbers(num1: number){    
//     let sum = 5 + num1
//     return "Hello World"
// }
// console.log(addTwoNumbers(123))
// ✅ This is right but still works
// function addTwoNumbers(num1: number): number{    
//     let sum = 5 + num1
//     // return "Hello World"                   // THis is give an error
//     return sum;                                 // This will work becoz it returns number type 
// }
// console.log(addTwoNumbers(123));
// 🎈 Example 4 : Working with arrays
// let arr:any[] = ["Ankit", 12, false]                      
// let names:string[] = ["Ankit", "Sahil", "Yash", "Pratik"]        // Automatically sets type as String
// let ages = [12, 44, 53, 76, 99]                      // Automatically sets type as Number
// 🎈 Example 5 : Working with arrays
// let ages = [12, 44, 53, 76, 99]
// let result = ages.map((x) : number => {
//     // return `Number : ${x}`               // This will throw an error.
//     return x + 2                            // THis will work
// })
// console.log(result)
// 🎈 Example 6 : Use of never
// SImilar to void, but void returns undefined and 'never' does not returns anything.
// 'never' function nver finishes
function abc() {
    // console.log("In function abc()")
    throw new Error("This is an error");
}
abc();
console.log(abc());
