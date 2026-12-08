/*let text = "Hello \"cc \" "

let queue = []


queue.unshift("Anna")
console.log("přišla Anna")

queue.unshift("Petr")
console.log("Do fronty přišel Petr")

queue.shift()
console.log("anna se dostala na radu")

queue.unshift("Honza")
console.log("přišel honza")

console.log("momentální pořadí fronty:" + queue.join(",pak "))

*/

let tank = []

tank.unshift("napsal")
console.log("napsal")

tank.unshift("vymazal")
console.log("vymazal")

tank.unshift("vlozil")
console.log("vlozil")

tank.shift()
console.log("ctrl + z")

tank.shift()
console.log("ctrl + z")

tank.unshift("font")
console.log("font")

console.log("poradi minulych akci:" + tank.join(" - "))
