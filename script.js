//alert("Hello world");

// console.log("Hello World");

// let name=5;
// let haha=6;

// console.log(name);
// console.log(haha);
// console.log(name+haha)

// function sayHello(){
//     alert(name+haha);
// }

// let msg = document.getElementById("msg")
// msg.innerText="Text is changed";
// function changeText(){
// }
// console.log("msg");

let h1=document.getElementById("h1")

function change(){
    h1.style.display="none";
    h1.style.padding="1"
    h1.style.justifyContent="1"
    h1.style.scale="1"
}
function setDarkTheme(){
    document.documentElement.style.setProperty('--bg-color','black')
    document.documentElement.style.setProperty('--text-color','white')
}
function setLightTheme(){
    document.documentElement.style.setProperty('--bg-color','white')
    document.documentElement.style.setProperty('--text-color','black')   
}