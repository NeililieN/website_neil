console.log("main.js is running");

const btn = document.querySelector("#color_btn");
const color_list=["red","green","blue","orange","cyan","purple","black","white"];
const position_list=["left","right","center"];
let value=0;

function color_chg(){
    value++;
    document.body.style.backgroundColor=color_list[value%color_list.length];
}
function btn_move(){
    value++;
    document.querySelector(".btn_wrapper").style.textAlign=position_list[value%position_list.length];
}


btn.addEventListener('click',color_chg);
btn.addEventListener('click',btn_move);