let number = document.getElementById("display");
let roller = document.getElementById("btn");
roller.onclick=function(){
    let r = (Math.floor((Math.random()*10))%6);
    number.textContent= r+1;
}