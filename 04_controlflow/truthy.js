const userEmail = []
if(userEmail) {
    console.log("GOt user email");
}else{
    console.log("Don't have user email");
}

//falsy values


//  false, 0, -0, BigInt, "", null,  undefined, Nan 


//truthy values
//"0", "false", " ", [], {}, function(){}


// if(userEmail.length === 0) {
//     console.log("Array is empty");
// }


const emptyobj = {}

if (Object.keys(emptyobj) .length === 0 ) {
    console.log("Object is empty");
}


//Nullish coalescing Operator(??) : null undefined

let val1;
//val1 = 5 ?? 10
//val1 = null ?? 10
//var1 = undefined ?? 15
//var1 = undefined ?? null ?? 10 ?? 15
//var1 = undefined ?? null
//var1 = 15 ?? 10


//console.log(var1);

//Terniary Opertor

//condition ? true : false

const iceTeaPrice = 100
iceTeaPrice >=80 ? console.log("Less than 80"): console.log
("more than 80")