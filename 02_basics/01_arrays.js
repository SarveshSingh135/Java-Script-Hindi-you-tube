//array

const myArray = ['apple', 'banana', 'cherry'];
//array banane ke liye square bracket ka use karte hai.
//array insdex 0 se start hota hai,aur array me same value multiple times ho sakti hai aur arry me different data type ke bhi value hoskti hai.
//console.log(myArray);

//Array methods*****
//console.log(myArray.length); //length of array
//console.log(myArray[0]); //accessing first element
//myArray.push("6,Alok"); //adding element at the end
//console.log(myArray);
//myArray.pop("cherry"); //removing last element
//console.log(myArray);
//myArray.unshift("apple"); //adding element at the beginning
//console.log(myArray);
//myArray.shift("banana"); //removing first element
//console.log(myArray);
//console.log(myArray.includes("banana"));//checking element is present or not;
//console.log(myArray.indexOf("cherry"));//gives index of element

//const newArray = myArray.join()
//console.log(myArray);
//console.log(newArray);//converting array to string;
//console.log(typeof newArray);

//slice,  splice

console.log("A", myArray);

const myn1 = myArray.slice(1,3)//slice method original array ko change nhi karta hai;


console.log(myn1);
console.log("B", myArray);

const myn2 = myArray.splice(1,2)
console.log("C", myArray);//splice method original array ko change karta hau;
console.log(myn2);