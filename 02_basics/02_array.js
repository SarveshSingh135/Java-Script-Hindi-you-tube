const marvel_heroes = ["Spider-Man", "Iron Man", "Hulk", "Thor", "Captain America"]
const dc_heroes = ["Superman", "Batman", "Wonder Woman", "Flash", "Green Lantern"]

//marvel_heroes.push(dc_heroes)//adding dc_heroes array as an element in marvel_heroes array

//console.log(marvel_heroes);
//concat method
//console.log(marvel_heroes[3][1]);

//marvel_heroes.concat(dc_heroes)//concat method original array ko change nhi karta hai;
//console.log(marvel_heroes);

//const allheroes = marvel_heroes.concat(dc_heroes)
//console.log(allheroes);

const all_new_heroes = [...marvel_heroes, ...dc_heroes]
//console.log(all_new_heroes);//spread operator bhi concat jaisa hi kaam karta hai;

//Spread operator ka use hum array ke elements ko alag alag karne ke liye karte hai;
//Spread operator ka use hum function me arguments pass karne ke liye bhi karte hai;

const another_array = [1,2,3,[4,5,6],7,[6,7, [4,5]]]

const real_another_array = another_array.flat(2)
console.log(real_another_array);//flat method nested array ko single array me convert kar deta hai;



console.log(Array.isArray("Sarvesh"));//Array.isArray method check karta hai ki given value array hai ya nhi;
console.log(Array.from("Sarvesh"));//Array.from method string ko array me convert karta hai;
console.log(Array.from({name: "Sarvesh"}));//Array.from method object ko array me convert karta hai,lekin object ke andar iterable hona chahiye tabhi wo array me convert hoga;


let score1 = 100
let score2 = 200
let score3 = 300

console.log(Array.of(score1, score2, score3));//array.of method given arguments ko array me convert kardeta hai;
