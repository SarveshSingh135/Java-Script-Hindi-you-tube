//ImmediatelyInvoked Function Expressions(IIFE)


function chai(){
    named:iife
    console.log(`DB CONNECTED`);
}
chai();//() pairenthesis bolte hai

( (name) => {
    console.log(`DB CONNECTED TWO $)
    {name}`);
})()(`hitesh`)
//IIFE ek aisa function hota hai jo define hote hi execute ho jata hai.
// function ko turant run kar dena, bina usse alag se call kiye.