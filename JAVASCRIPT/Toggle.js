const lightBtn = document.querySelector("#light");
const darkBtn = document.querySelector("#dark");

const THEME_KEY = "theme";

function applyTheme(theme){
    document.body.classList.remove("light-theme", "dark-theme");
    document.body.classList.add(theme);
    localStorage.setItem(THEME_KEY , theme);
}

window.addEventListener("DOMContentLoaded",()=>{

    const saved_item = localStorage.getItem(THEME_KEY) || "light-theme";
    applyTheme(saved_item);
    
});

lightBtn.addEventListener("click",()=>{
     applyTheme("light-theme");
});

darkBtn.addEventListener("click",()=>{
      applyTheme("dark-theme");
});