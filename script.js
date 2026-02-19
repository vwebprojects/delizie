window.addEventListener("scroll", function(){
    var header = document.querySelector("header");
    header.classList.toggle("abajo",window.scrollY>0);
})

const nav = document.querySelector("#nav");
const abrir = document.querySelector("#abrir");
const cerrar = document.querySelector("#cerrar");
const navLinks = document.querySelector(".nav-list");
const image = document.querySelector(".image-container");

abrir.addEventListener("click", () => {
    nav.classList.add("visible");
})

cerrar.addEventListener("click", () => {
    nav.classList.remove("visible");
})

navLinks.addEventListener("click", () => {
    nav.classList.remove("visible");
})

abrir.addEventListener("click", () => {
    image.classList.add("image");
})

cerrar.addEventListener("click", () => {
    image.classList.remove("image");
})

navLinks.addEventListener("click", () => {
    image.classList.remove("image");
})