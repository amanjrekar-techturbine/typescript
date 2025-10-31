// making a property or parameter optional means it doesn’t have to be provided — it's not required.

type User = {
    name : string,
    pass : number,
    creditCardDetails? : number
}

let u : User = {
    name : "Ankit",
    pass : 1234
}

let u2 : User = {
    name : "Ankit",
    pass : 1234,
    creditCardDetails : 9892
}

console.log(u)
console.log(u2)

export {}