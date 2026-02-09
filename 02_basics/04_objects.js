//const tinderuser = new Object(); //Singleton Object Using Object Constructor
const tinderuser = {}//Singleton Object Using Object Literal;

tinderuser.id = "123abc";
tinderuser.name ="sarvesh";
tinderuser.isLoggedIn = false;


//console.log(tinderuser);//printing the tinderuser object;


const regularUser = {
    email:"Sarrf@gmail.com",
    fullname:{
        usernamefullname:{
            firstname:"Sarvesh",
            lastname:"Singh"
        }
    }
}

//console.log(regularUser.fullname.usernamefullname.firstname);//accessing nested object property;



const obj1 = {1:"a", 2:"b"};//object with numeric keys
const obj2 = {3:"c", 4:"d"};
const obj4 = {5:"e", 6:"f"};

const obj3 = {...obj1, ...obj2, ...obj4};//merging two objects using spread operator
//console.log(obj3);//printing the merged object;


const users =[
    {
        id: "1",
        name:"Sarvesh",
        age:24,
    },
    {
        id: "2",
        name:"Rahul",
        age:25,
    }
]

//console.log(users);

users[1].email
console.log(tinderuser);//accessing non-existing property returns undefined;

console.log(Object.keys(tinderuser));//getting all keys of the object as an array;
console.log(Object.values(tinderuser));//getting all value of the object as an array;
console.log(Object.entries(tinderuser));//getting all key-value pairs of the object as an array of arrays;
//Object methods like keys, values, entries return arrays which can be further manipulated using array methods;



const course = {
    coursename: "JavaScript",
    price:999,
    courseInstructor:"Sarvesh Singh",
}
// course.courseInsructor

const {courseInstructor} = course;//object destructuring
//console.log(courseInstructor);//printing the destructured value;
console.log(Instructor);

// {
   // "name": "Sarvesh",
   // "coursename": "JavaScript",
   // "price": "free",
//}
  