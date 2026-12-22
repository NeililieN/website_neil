console.log("interactive.js is running")

const button =document.querySelector("#button_int");
let value=0;

function add(){
    value++;
    button.setAttribute.innerText(`${value}`)
}

button.addEventListener('click',add)