const btn1 = document.querySelector("#btn1");
const btn2 = document.querySelector("#btn2");
const display = document.querySelector('#display');

let value1 = 0;

btn1.addEventListener("click",()=>{

      if(value1 >= 10){
        alert('Stop!!');
        return;
      }
   
       value1++; 
       display.textContent=value1;
      
});


btn2.addEventListener("click",(e)=>{

    
   if (value1 <= 0) {
        alert("Cannot Decrement!!");
        return;
    }

    value1--;
    display.textContent = value1;

});
