const text_area = document.getElementById("text");
const countDisplay = document.getElementById("count");

let counter = 0;

text_area.addEventListener('input',(event)=>{

    const length = text_area.value.length;

    countDisplay.textContent = length;

    if(length > 100){
        text_area.style.color="red";
    }
    else{
        text_area.style.color="black";
    }


});
