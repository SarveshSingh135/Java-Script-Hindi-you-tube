const PromiseOne = new Promise(function(resolve, reject) {
  // Promise ko implement karte hai
  //promise me do part hote hai resolve ya to reject hota hai
  //async task
  //DB calls, cryptography,network
  setTimeout(function(){
    console.log('Async task i complete');
    resolve()
  },1000)
})

PromiseOne.then(function(){
    console.log("Promise consumed");
})


new Promise (function(resolve,reject){
    setTimeout(function(){
        console.log("Async task 2")
        resolve()
    },1000)
}).then(function(){
    console.log("Async 2 reolved");
})


const promiseThree = new Promise(function(resolve, reject){
    setTimeout(function(){
        resolve({username:"chai", email: "chai@example.com"})
    }, 1000)
})

promiseThree.then(function(user){
    console.log(user);
})


const promiseFour  = new Promise(function(resolve, reject){
    setTimeout(function(){
        let error = true
        if(!error){
            resolve({
                username:"Sarvesh" , password:"123"})
        }else{
            reject('ERROR: Something went wrong')
        }
    }, 1000)
})

promiseFour.then((user) => {
    console.log(user);
    return user.username
}).then((rnameuse) => {
    console.log(username);
}).catch(function(error){
    console.log(error);
}).finally(() =>console.log("The Promise is either resolved or rejected") )




const promiseFive = new Promise(function(reslove,reject){
    setTimeout(function(){
        let error = true 
        if(!error) {
            reslove({username: "alok", password: "123"})
        }else {
            reject('ERROR:Something went wrong')
        }
    }, 1000)
})

//promiseFive.then
async function consumePromiseFiv(){
    try{
        const response = await promiseFive
    console.log(response);
    }catch(error) {
        console.log(error);
    }
}


consumePromiseFiv()

// async function getAllUsers(){
//     // const response = await fetch('https://jsonplaceholder.typicode.com/users')
//     // const data = response.json()
//     // console.log(data);
//     try{
//         const response = await fetch('https://jsonplaceholder.typicode.com/users')
//     const data = response.json()
//     console.log(data);
//     }catch(error){
//         console.log("E: ", error);
//     }
// }
//getAllUsers()


fetch('https://api.github.com/users/hiteshchoudhary')
.then((response) => {
    return response.json()
})
.then((data) => {
    console.log(data);
})
.catch((error) =>console.log(error))