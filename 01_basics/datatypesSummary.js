// Notes
// Primitive data types: 7 types;
//1.Number 2.string 3. boolean 4.undefined 5.null 6.bigint 7.symbol

const score = 100;
const scoreValue = 100.5;
//console.log(`Score: ${score}, Type of Score: ${typeof score}`);//Number

const isLoggedIn = false;//bolean
const outsideTemp = null;//object (this is a bug in js)
let userEmail;//undefined
//console.log(`isLoggedIn: ${isLoggedIn}, Type of isLoggedIn: ${typeof isLoggedIn}`);
//.log(`outsideTemp: ${outsideTemp}, Type of outsideTemp: ${typeof outsideTemp}`);
//console.log(`userEmail: ${userEmail}, Type of userEmail: ${typeof userEmail}`);

const id = Symbol('123');
console.anotherId = Symbol('123');
//console.log(id===console.anotherId);//false=boolean

const bigNumber = 12345678891235632n;//bigint



//Non-Primitive data types(Reference): 3 types;
//1.object 2.array 3.function
// non-Primitive ko Reference type bhi bolte  hai kyoki ye actual value ko store nhi krte hai balki us value ka address store krte hai jo memory me hota hai.

const heroes = ["shaktiman", "doga", "naagraj"];//array
let myObj = {
    name: "sarvesh",//object
    age: 24,
    isLoggedIn:false,
}

function myFunctin(){            //function
    console.log("helloworld");
}

console.log(typeof heroes);
console.log(typeof myObj);
console.log(typeof myFunctin);








//+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ 

//MEMORY
//STACK AND HEAP MEMORY

//Primitvie data type me stack memory use hoti hai
//stack memory me copy value store hoti hai aur  direct access hota hai 

//Non-primitive data type me heap memory use hoti hai
//heap memory me actual value store hoti hai  aur stack me us value ka address store hote hai


let myinstaname = "Sarveshsingh01"//stack memory

let anothername = myinstaname//value copy
anothername = "Sarvesh"//change value
console.log(myinstaname);
console.log(anothername);

let userOne={                 //object in heap memory
    email:"usera@google.com",
    upi:"user@ybl"
}

let userTwo = userOne//address copy
userTwo.email="Sarvesh@google.com",
console.log(userOne.email);
console.log(userTwo.email);