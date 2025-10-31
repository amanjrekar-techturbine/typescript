// In TypeScript, an interface is a way to define the structure (shape) of an object — 
// including its properties, their types, and sometimes its behavior (methods). 

// 🎈 Example 1 :

// interface User {
//     name: string,
//     age: number 
// }

// let u : User = {
//     name : "Ankit",
//     age : 22
// }

// 🎈 Example 2 :

// interface User {
//     readonly id : number,
//     name : string,
//     pass : number,
//     // showDetails : () => string              // This is also way
//     showDetails() : string
// }

// ⭐️ We can reopen the interface again
// interface User {    
//     couponId : number
// }

// let u1 : User;

// u1 = {
//     id : 321,
//     name : "Ankit",
//     pass : 9892,
//     showDetails : function(){
//         return `Id : ${this.id}`;
//     },
//     couponId : 1111

// }

// console.log(u1)

// 🎈 Example 3 : Using extend

// interface User {
//     readonly id : number,
//     name : string,
//     pass : number,
//     // showDetails : () => string              // This is also way
//     showDetails() : string
// }

// interface User {    
//     couponId : number
// }

// interface Admin extends User {
//     isAdmin : boolean
// }

// let u1 : Admin = {
//     id : 321,
//     name : "Ankit",
//     pass : 9892,
//     showDetails : function(){
//         return `Id : ${this.id}`;
//     },
//     couponId : 1111,
//     isAdmin : false

// }

// console.log(u1)

// 🎈 Example 3 : Difference between Type and Interface (Extending an interface)

// Using Interface

// interface Animal {
//   name: string;
// }

// interface Bear extends Animal {
//   honey: boolean;
// }

// const bear = getBear();
// bear.name;
// bear.honey;

// Using Type 

// type Animal = {
//   name: string;
// }

// type Bear = Animal & { 
//   honey: boolean;
// }

// const bear = getBear();
// bear.name;
// bear.honey;

// 🎈 Example 4 : Difference between Type and Interface (Reopening)

// In interface

// interface User {
//     name : string,
//     pass : number
// }

// interface User {
//     isAdmin : boolean
// }

// let user1 : User = {
//     name : "Ankit",
//     pass : 1234,
//     isAdmin : false
// }

// console.log(user1)

// In Type

// type User = {
//     name : string,
//     pass : number
// }

// type User = {                // Duplicates are not allowed in type
//     isAdmin : boolean
// }


export {}