var tablinks=document.getElementsByClassName("tab-links");
var tabcontents=document.getElementsByClassName("tab-contents");
function opentab(tabname){
    for( let tablink of tablinks){
        tablink.classList.remove("active-link")
    }
    for( let tabcontent of tabcontents){
        tabcontent.classList.remove("active-tab")
    }
    event.currentTarget.classList.add("active-link");
    document.getElementById(tabname).classList.add("active-tab")
}
const menuToggle = document.querySelector(".menu-toggle");
const navList = document.querySelector(".navlist");

menuToggle.addEventListener("click", () => {
    navList.classList.toggle("active");
});

const closeMenu = document.querySelector(".close-menu");

closeMenu.addEventListener("click", () => {
    navList.classList.remove("active");
});



