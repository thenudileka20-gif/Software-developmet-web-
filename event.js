function changeText(){
    document.getElementById('msg').innerHTML="You clicked the button.";
    document.getElementById('msg').style.color="color";
}

let msg = document.getElementById('msg');
let input=document.getElementById('input');
function changeText(){
    msg.innerHTML="You clicked the button.";
    msg.style.color=input.value;
}


document.getElementById("myInput").addEventListener('keyup',function(){
    document.getElementById("output").innerHTML=this.value;

});
 
document.getElementById("box").addEventListener('mouseover',function(){
    this.style.background='green';
});

document.getElementById("box").addEventListener('mouseout',function(){
    this.style.color="red";
    this.style.background='blue';
});
document.getElementById("text").addEventListener('dblclick',function(){
    this.style.color="pink";
    this.style.background='blue';
});

document.getElementById("email").addEventListener("focus",function(){
    this.style.border="2px solid blue";
});

document.getElementById("email").addEventListener("blur",function(){
    this.style.border="1px solid gray";
})