// const { createElement } = require("react");

const input = document.querySelector("#name");
const button = document.querySelector("#smt");
// const display = document.querySelector("#display");
const container1 = document.querySelector('.container');


            // this is the second one using the arrays

function showUsers(){

    container1.innerHTML = "";


    let arr = JSON.parse(localStorage.getItem(("users"))) || [];

    arr.forEach((user) => {
         let p = document.createElement('p');
         p.textContent = "Welcome " + user;
         container1.append(p);
    });

}

window.addEventListener("DOMContentLoaded", showUsers);

button.addEventListener("click",()=>{

    const name_1 = input.value;

    let values = JSON.parse(localStorage.getItem("users")) || [];

    values.push(name_1);

    localStorage.setItem("users",JSON.stringify(values));

    showUsers();

});























            //    this is one method of localStorage to handle the values

// window.addEventListener("DOMContentLoaded",()=>{

//     const savedItem = localStorage.getItem("key");

//     let p = document.createElement('p');

//     if(savedItem){
//            p.textContent = "Welcoeme " + savedItem;
//            container1.append(p);
//     }

// });

// button.addEventListener("click",()=>{

//      const name1 = input.value;

//      const uniqueKey = "user_" + Date.now();

//     localStorage.setItem(uniqueKey,name1);
//     let p = document.createElement('p');

//      container1.append(p);
//     p.textContent = "Welcome " + name1;

// });
