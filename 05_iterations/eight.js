const myNums = [1,2,3]

// const myTotal = myNums.reduce(function (acc,curval){
//     console.log(`acc: ${acc} and currval: ${curval}`);
//     return acc + curval
// }, 3)


const myTotal = myNums.reduce( (acc, curr) => acc+curr,0)

console.log(myTotal);



const shoppingCart = [
    {
        itemName:"js course",
        price: 3000
    },
    {
        itemName:"python course",
        price: 5000
    },
    {
        itemName:"java course",
        price: 12000
    },
    {
        itemName:"web developement course",
        price: 30000
    },
    {
        itemName:"mobile development course",
        price: 2500
    },
]

const priceToPay = shoppingCart.reduce((acc, item) => acc + item.price ,0)

console.log(priceToPay);