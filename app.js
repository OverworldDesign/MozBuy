const htmlRef = document.documentElement;


//Block initial animetions
htmlRef.classList.add("blockAnimations");

//#region 
async function loadNavBar() {
    const navbarPlaceholder = document.getElementById('navbardesign');
    try{
        const response = await fetch('navbar.txt');
        const navbardesign = await response.text();

        navbarPlaceholder.innerHTML = navbardesign;
    }
    catch(error) {
        console.error('could not load navbar');
        console.error(error);
        navbarPlaceholder.innerHTML = 'could not load navbar';
    }
}
loadNavBar();
//#endregion

//#region pageTheme
const themeBtn = document.getElementById("toggle-theme") || null;
let savedTheme = localStorage.getItem("savedTheme") || "dark";

//Page theme
updatePageTheme(savedTheme); //update theme on start
if(themeBtn){
    themeBtn.addEventListener("click", () => {
        let newTheme = "light";
        if (savedTheme !== "dark") newTheme = "dark"

        localStorage.setItem("savedTheme", newTheme);
        updatePageTheme(newTheme);
    });
}

function updatePageTheme(newTheme){
    savedTheme = newTheme;
    htmlRef.setAttribute("data-theme", newTheme);
}
//#endregion

//#region NormalCode

//#region horizontal scroll
const sliders = document.querySelectorAll('.trendingNow');
sliders.forEach((slider) => {
    slider.addEventListener('wheel', (e) => {
        if (slider.scrollWidth > slider.clientWidth && e.deltaY !==0){
            e.preventDefault();
            slider.scrollLeft += e.deltaY;
        }
    });
});
//#endregion

//#endregion


//Reenable animations
window.addEventListener("load", () => {
    requestAnimationFrame(() => {
        htmlRef.classList.remove("blockAnimations");
    })
});