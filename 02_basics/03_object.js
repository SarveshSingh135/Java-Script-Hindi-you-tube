//singleton object

//object literals

const mySym = Symbol("Key1");



const JsUser = {
    name:"sarvesh",
    "full name":"Sarvesh Singh",
    age:24,
    hobbies:["coding","reading","gaming"],
    email: "Sarvesh2000@gmail.com",
}
//console.log(JsUser.email);//accessing object property using dot notation;
//console.log(JsUser["hobbies"]);//accessing object property using bracket notation  ;
//console.log(JsUser["full name"]);//accesing object property using bracket notation with space in property name ;
//console.log(JsUser[mySym]);//accessing object property using symbol as key;
//console.log(JsUser["email"]);//accessing object property using bracket notation with string key;

//console.log(JsUser.greeting);//undefined kyuki greeting property object me defined nhi hoti hai;

//Dot notation me property name directly dena padta hai;
//bracket notation me property name string ke form me dena padta hai;
//object me hum kisi bhi data type ke value store kar sakte hai,jaise ki string,number,array,boolean,aur even function bhi;
//JsUser.email ="Sarvesh2001@gmail.com"
//Object.freeze(JsUser);//freeze method object ko immutable banata hai, isse object ke properties change nahi ho sakte;
//JsUser.email="Sarvesh2002@gmail.com"
//console.log(JsUser);

JsUser.greeting = function(){
    console.log("Hello Js User");
}

JsUser.greetingTwo = function(){
    console.log(`Hello Js User, ${this.name}`);
}

console.log(JsUser.greeting())//calling the function and printing the output;
console.log(JsUser.greetingTwo())//calling the function and printing the output;
//this keyword object ke andar function me use hota hai jo current object ko refer karta hai;
//object methods

