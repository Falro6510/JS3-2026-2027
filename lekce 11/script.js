// lekce 11
/*
let seznam1 = [1,2]
let final = seznam1.concat([3,4])
console.log(final)
let pismena = ['a','b','c']
let vysledek = pismena.splice(1,1)
console.log(pismena) // a , c
console.log(vysledek) // b
//

let jmena = ['Jan' , 'Daniel' , 'Max']
jmena.forEach((jmeno , index) => {
  console.log(`${index + 1}. ${jmeno}`)
})
*/
// let ceny = [15,500,70,3,9]
// let soucet = 0
// ceny.forEach((value,index) => {
//
// soucet += value
//
// })
//
let tmp = 0
let teploty = [15,20,25,30,30,-999,25,17,36,999,12]
teploty.forEach((val,ind) => {
  if (val > 24) {
   console.log(`Den ${ind +1}: ${val} *C`)
    tmp += 1
  }
})
console.log(tmp)
