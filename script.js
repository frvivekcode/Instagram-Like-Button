let post=document.querySelector("img")
let heart=document.querySelector("#heart")
var love=document.querySelector('#love')

let clr="black";
function toggleHeart(){
    if(clr=="black"){
        heart.innerHTML='<i class="ri-heart-3-fill"></i>';
        heart.style.color="red";
        clr="red";
    }
    else{
        heart.innerHTML='<i class="ri-heart-3-line"></i>';
        heart.style.color="black"
        clr='black'
    }
}
 
 heart.addEventListener('click',toggleHeart);

 post.addEventListener('dblclick',function(){
    heart.innerHTML='<i class="ri-heart-3-fill"></i>';
        heart.style.color="red";
        clr="red";
        love.style.opacity=1
        love.style.transform='translate(-50%,-50%)scale(1)rotate(-0deg)'
        setTimeout(function(){
            love.style.transform=''
            love.style.transform='translate(-50%,-300%)scale(1)rotate(-60deg)'

        },600)
         setTimeout(function(){
            love.style.opacity=0

        },800)
        setTimeout(function(){
            love.style.transform='translate(-50%,-50%)scale(0)rotate(-0deg)'

        },1000)
 })