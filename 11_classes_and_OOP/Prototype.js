let myHeroes = ["thor" , "spiderman"]

let heroPower = {
    thor: "hammer",
    spiderman: "sling",

    getSpiderPower:function(){
        console.log(`Spidy power is${this.spiderman}`);
    }
}

Object.prototype.sarvesh = function(){
    console.log(`sarvesh is present in all objects`);
}
Array.prototype.heySarvesh = function(){
    console.log(`Sarvesh says hello`);
}


//heroPower.sarvesh()
myHeroes.sarvesh()
myHeroes.heySarvesh()
//heroPower.heyHitesh()


//inheritance



const User = {
    name: "chai",
    email: "chai@google.com"
}
 const Teacher ={
    makeVideo : true
 }

 const TeachingSupport = {
    isAvailable : false
}

 const TASuport = {
    makeAssignment :'JS assignment',
    fuulTime : true,
    __proto__: TeachingSupport
 }

Teacher.__proto__= User


//Modern  Syntax

Object.setPrototypeOf(TeachingSupport,Teacher)

let anotherUsername = "ChaiAurCode    "

String.prototype.trueLength = function(){
    console.log(`${this}`);
    console.log(`${this.name}`);
    console.log(`True length is:${this.trim(). length}`);
}


anotherUsername.trueLength()

"Sarvesh".trueLength()
"iceTea".trueLength()