const name = "Sarvesh Singh";//string
const repocount = 234;//number
//console.log(name +repocount);//Sarvesh Singh234
//console.log(typeof name);

console.log(`Hello my name is ${name} and my repo count is${repocount}`);

const gameName ="God of war";//string with space

//console.log(gameName[0]);
//console.log(gameName.__proto__);
console.log(gameName.charAt(4))


//console.log(gameName.length);
const newString = gameName.substring(0,4);
console.log(newString)

const anotherString = gameName.slice(-8, -4);
console.log(anotherString);

const newString2 = gameName.slice(5,10);
console.log(newString2);

const newStringOne = "  Sarvesh    ";
console.log(newStringOne);
console.log(newStringOne.trim());

// url Replace
const url = "https://sarvesh.com/profile.html";



console.log(url.replace("profile","contact"));
console.log(url.includes('sarvesh'));
console.log(url.includes('Alok'));
console.log(gameName.split('-'));