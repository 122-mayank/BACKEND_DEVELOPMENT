const container = document.querySelector(".container");

document.querySelector('#btn_add').addEventListener('click',(event)=>{

    let val = document.querySelector("#ipt").value;

    console.log(val);
    let p = document.createElement("p");
    p.textContent = val;

    let button_1 = document.createElement("button");
    button_1.textContent= 'Delete';
    button_1.classList.add('blue');

    button_1.addEventListener("click", () => {
        p.remove();
        button_1.remove();
    });

    // Append both
    container.append(p);
    container.append(button_1);

});