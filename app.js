
//#region pageTheme
const themeBtn = document.getElementById("toggle-theme");
const htmlRef = document.documentElement;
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


htmlRef.classList.add("blockAnimations");
window.addEventListener("load", () => {
    requestAnimationFrame(() => {
        htmlRef.classList.remove("blockAnimations");
    })
});