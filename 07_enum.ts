// In TypeScript, an enum (short for enumeration) is a special type 
// that allows you to define a set of named constants — like status, roles, directions, etc.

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

enum HttpStatus {
    Ok = 200,
    NotFound = 400,
    ServerError = 500
}

// // console.log(HttpStatus[0])                  // Returns Undefined
// console.log(HttpStatus.NotFound)
console.log(HttpStatus[500])

export {}