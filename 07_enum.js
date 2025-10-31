"use strict";
// In TypeScript, an enum (short for enumeration) is a special type 
// that allows you to define a set of named constants — like status, roles, directions, etc.
Object.defineProperty(exports, "__esModule", { value: true });
// 🎈 Example 1 :
// enum Direction {
//     North,
//     South,
//     East,
//     West
// }
// let mumbaiDirection:Direction = Direction.North
// console.log(mumbaiDirection)                // Returns 0
// console.log(Direction[2])                // Returns North
// 🎈 Example 2 :
var HttpStatus;
(function (HttpStatus) {
    HttpStatus[HttpStatus["Ok"] = 200] = "Ok";
    HttpStatus[HttpStatus["NotFound"] = 400] = "NotFound";
    HttpStatus[HttpStatus["ServerError"] = 500] = "ServerError";
})(HttpStatus || (HttpStatus = {}));
// // console.log(HttpStatus[0])                  // Returns Undefined
// console.log(HttpStatus.NotFound)
console.log(HttpStatus[500]);
