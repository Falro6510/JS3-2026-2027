/*let vanocni_trhy = ['trdelnik' , 'churros' , 'prazska sunka']
let ceskeJidlo = ['svickova' , 'kure na paprice']
let italskeJidlo = ['pizza' , 'testoviny']

let jidlo = vanocni_trhy.concat(ceskeJidlo , italskeJidlo, 'mrkev' , ['rohlik' , 'houska'])
console.log(jidlo)*//*

let ranni = ['Eva' , 'Petr']
let odpoledni = ['Jana']

let vsichni = odpoledni.concat(ranni)
console.log(vsichni.join(' a ') + ', ' + vsichni.length)

vsichni.sort()
let cisla = [3,1,2,10]
cisla.sort()
cisla.sort((a,b) => a-b) // vzestupne
cisla.sort((a,b) => b-a) //sestupne*/

let barvy = ['cervena' , 'modra' , 'zluta' , 'zelena', 'fialova']
//let smazane = barvy.splice(0,2)
//let smazane = barvy.splice(0)
let smazane = barvy.splice(0,2, 'bila' , 'cerna', 'idk')
let smazane2 = barvy.splice(0,3)
