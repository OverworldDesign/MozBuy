

const htmlRef = document.documentElement;

//Block initial animetions
htmlRef.classList.add("blockAnimations");


//#region pageTheme
const themeBtn = document.getElementById("toggle-theme");
let savedTheme = localStorage.getItem("savedTheme") || "dark";

//Page theme
updatePageTheme(savedTheme); //update theme on start
themeBtn.addEventListener("click", () => {
    let newTheme = "light";
    if (savedTheme !== "dark") newTheme = "dark"

    localStorage.setItem("savedTheme", newTheme);
    updatePageTheme(newTheme);
});

function updatePageTheme(newTheme){
    savedTheme = newTheme;
    htmlRef.setAttribute("data-theme", newTheme);
}
//#endregion

//Reenable animations
window.addEventListener("load", () => {
    requestAnimationFrame(() => {
        htmlRef.classList.remove("blockAnimations");
    })
});