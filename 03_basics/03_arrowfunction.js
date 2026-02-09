const user = {
    username: "Sarvesh",
    price:999,

    welcomeMesage:function(){
        console.log(`${this.username},welcome to website`);
    }

}

//user.welcomeMesage()
//user.username = "Alok"
//user.welcomeMesage()

//console.log(this);
//function chai(){
   // let username ="hitesh"
   // console.log(this);
//}
//const chai = function(){
   // let username = "hitesh"
    //console.log(this.username)
//}

const chai= () => {
    let username = "hitesh"
    console.log(this);
}
//chai()

//arrow function

//const addTwo = (num1, num2) => {  //arrow function
    //return num1 + num2
//}
  //const addTwo = (num1, num2) => num1+num2

const addTwo = (num1, num2) => (num1 + num2)

console.log(addTwo(3,4))


