//Dates


let myDate = new Date();//Date ek object hai;
//console.log(myDate.toDateString());
//console.log(myDate.toTimeString());
//console.log(myDate.toLocaleString());
//console.log(myDate.toISOString());
//console.log(myDate.toJSON());
//console.log(myDate.toString());
//console.log(myDate.toUTCString());
//console.log(myDate.toLocaleDateString());
//console.log(myDate.toLocaleTimeString());
//console.log(myDate.getDate());
//console.log(myDate.getDay());

//onsole.log(myDate.getFullYear());

//let myCreatedDate = new Date(2023,0,13);//13 jan 2023

//let myCreatedDate = new Date(2025,2,5,19,3)//5 march 2025 7:03 pm
//moths start form 0 to 11;
//let myCreatedDate = new Date("2025-03-15")//15 march 2025
let myCreatedDate = new Date("01-14-2025")
//console.log(myCreatedDate);
//console.log(myCreatedDate.toLocaleString());
let myTimeStamp = Date.now();

//console.log(myTimeStamp);
//console.log(myCreatedDate.getTime());
//console.log(Math.floor(Date.now()/1000));

let newDate = new Date();
//console.log(newDate);
//console.log(newDate.getDay());
//console.log(newDate.getMonth());
//console.log(newDate.getMinutes());
//console.log(newDate.getHours());

newDate.toLocaleString('default',{
    weekday: 'Long',
    timeZZone:'Asia/Kolkata'
})