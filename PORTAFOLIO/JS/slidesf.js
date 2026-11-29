const bg1 = document.querySelector(".hero__bg--1");
const bg2 = document.querySelector(".hero__bg--2");

const images = [
  "url('./img/Arenal.jpg')",
  "url('./img/ICOINS/sieuwert-otterloo-WLt_v_mrnD4-unsplash.jpg')",
  "url('./img/Arenal.jpg')",
  
];

let index = 0;
let current = bg1;
let next = bg2;

// inicial
current.style.backgroundImage = images[0];
current.classList.add("active");

function changeSlide() {

  index = (index + 1) % images.length;

  next.style.backgroundImage = images[index];

  // activar siguiente
  next.classList.add("active");

  // desactivar actual
  current.classList.remove("active");

  // reiniciar animación zoom
  next.style.animation = "none";
  void next.offsetWidth;
  next.style.animation = "zoomHero 7s ease forwards";

  // swap
  [current, next] = [next, current];
}

// cada 7 segundos
setInterval(changeSlide, 7000);