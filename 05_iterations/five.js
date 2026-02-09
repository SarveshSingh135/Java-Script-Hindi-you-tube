const coding = ["js","ruby","java","python","cpp"]

//coding.forEach( function (item){
   // console.log(item)
//})

// coding.forEach((item) => { // basic call back function
//     console.log(item);
// })
//coding.forEach(printMe)

// coding.forEach((item, index, arr) => {
//     console.log(item,index,arr);
// })

const myCoding = [
    {
    languageName: "javascript",
    languagefileName: "js"
    },
    {
    languageName: "java",
    languagefileName: "java"
    },
    {
    languageName: "python",
    languagefileName: "py"
    },
]

myCoding.forEach((item) =>{

    console.log(item.languageName);
})
