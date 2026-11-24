let seznam1 = [1,2,3,4,5]
let seznam2 = ['1' , [1,2,3] , 1 , true , 1.00]
// .push() == .append v python , + .pop()
// seznam.length --  je to atribut takže bez závorky
// seznam1[0]
//.join specified separators
//ze zacatku je shift - odstrani, unshift - přidá
//-1 == nenalezeno u .indexOf

console.log('Tohle je seznam2 ' + seznam2.join(' - ') + ' , má v sobě ' + seznam2.length + ' typů proměnných. Moje oblíbená je: ' + seznam2[2])
