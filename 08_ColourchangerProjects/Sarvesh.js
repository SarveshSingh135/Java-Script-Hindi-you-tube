const buttons = document.querySelectorAll('.button');
const body = document.querySelector('body');

buttons.forEach(function(button){
    console.log(button);
    button.addEventListener('click',function(e){
        console.log(e)
        console.log(e.target);
        if(e.target.id ==='gray'){
            body.style.backgroundColour = e.target.id;           
        }
        if(e.target.id ==='White'){
            body.style.backgroundColour = e.target.id;   
        }
        if(e.target.id ==='blue'){
           body.style.backgroundColour = e.target.id; 
        }
        if(e.target.id ==='yellow'){
           body.style.backgroundColour = e.target.id;            
        }
        if(e.target.id ==='Purple'){
           body.style.backgroundColour = e.target.id;            
        }
    });
});
