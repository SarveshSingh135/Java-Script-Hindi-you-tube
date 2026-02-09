function saymyname(){
    console.log("S")
    console.log("A")
    console.log("R")
    console.log("V")
    console.log("E")
    console.log("S")
    console.log("H")
}

//saymyname()

//function addTwoNumbers(num1, num2){//function defintion with parameters;
    //console.log(num1 + num2);
//}
function addTwoNumbers(num1, num2){//function defintion with parameters;
    //let result = num1 + num2;
    //return result;
}

const result = addTwoNumbers(5,10);//function call with arguments;

//console.log("Result:", result);//printing the-returned value from the function;

//function parameters are the names listed in the function definition.
//function arguments are the real values passed to the function.
//A function can have zero or more parameters.
//A function can return a value using the return statement. If no return statement is used, the function returns undefined by default.



//function loginUserMessage(username="ankur"){
    //if(!username){
        //console.log("Please enter a username");
       // return
   // }

   // return `${username} just logged in`
//}

//console.log(loginUserMessage("sarvesh"))//function call with argument;
//console.log(loginUserMessage("Alok"))

//function calculatecartPrice(val1, val2, ...num1){ 
   // return num1
//}

//console.log(calculatecartPrice(400,500,600,700))

const user = {
    username:"hitesh",
    prices:199
}

function handleobject(anyobject){
    console.log(`Username is ${anyobject.username} and prices is
       ${anyobject.prices}`);
}

//handleobject(user)
handleobject({
    username:"sam",
    price: 399
})

const myNewArray = [200,400,100,600]

function returnSecondValue(getArray){
    return getArray[1]
}

console.log(returnSecondValue(myNewArray));