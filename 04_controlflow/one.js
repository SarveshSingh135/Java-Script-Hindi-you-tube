//if
//const isuserloggedIn = true
//const temperature = 41

//if(temperature<50){
    //console.log("less than 50");
//}else{
//console.log("tempratureis greater than 50");
//}
//console.log("execute");



//Comperison Operator
//<, >, <=,>=, ==,!=, ===, !==


//const score =300
//if (score >100) {
   // let power = "fly"
   // console.log(`User power: ${power}`);
//}

//console.log(`User power: ${power}`);



//const balance = 1000

//if(balance > 500) console.log ("test"),console.log("test2");{wrong method}


//if(balance < 500) {
    //console.log("less than 500");
//}else if (balance <750 ){
    //console.log("less than 750");
//}else if(balance < 900) {
   // console.log("less than 900")
//}else{
    //console.log("less than 1200");
//}

const userloggedIn = true
const debitcard = true
const loggedInFromGoogle = false
const loggedInFromEmail = true

if (userloggedIn && debitcard && 2 ==2 ){//&& and
    console.log("Allow to buy course");
}

if(loggedInFromGoogle || loggedInFromEmail) {// || OR
    console.log("User logged in");
}