const themeBtn = document.getElementById('toggle-theme');
const htmlElement = document.documentElement;

themeBtn.addEventListener('click', () => {
    const currentTheme = htmlElement.getAttribute('data-theme');

    if(currentTheme=='dark'){
        htmlElement.setAttribute('data-theme', 'white')
    }
    else{
        htmlElement.setAttribute('data-theme', 'dark')
    }
});