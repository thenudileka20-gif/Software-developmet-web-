document.getElementById("nameInput").addEventListener('keyup',function(){
    document.getElementById("output").innerHTML=this.value;

});

document.getElementById("box").addEventListener('mouseover',function(){
    this.style.background='lightblue';
});

document.getElementById("box").addEventListener('mouseout',function(){
    this.style.color="blue";
    this.style.background='pink';
});
document.getElementById("box.hover").addEventListener('dblclick',function(){
    this.style.border='blue';
});


document.getElementById("name").addEventListener("blur",function(){
    this.style.border="1px solid gray";
});