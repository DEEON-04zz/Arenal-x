document.addEventListener("DOMContentLoaded", () => {

  // 🌐 LANG SELECTOR
  const langBtn = document.querySelector(".lang-btn");
  const langMenu = document.querySelector(".lang-menu");

  if (langBtn && langMenu) {

    langBtn.addEventListener("click", () => {
      langMenu.classList.toggle("show");
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest(".lang-selector")) {
        langMenu.classList.remove("show");
      }
    });

  }

  // 🔥 NAV SCROLL
  const nav = document.querySelector(".nav__container");

  if (nav) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 50) {
        nav.classList.add("scrolled");
      } else {
        nav.classList.remove("scrolled");
      }
    });
  }

});