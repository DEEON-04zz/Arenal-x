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

  // 🍔 MENÚ HAMBURGUESA
  const toggle = document.getElementById("navToggle");
  const list = document.querySelector(".nav_list");
  const bar = document.querySelector(".nav__container");

  if (toggle && list) {
    const setMenu = (open) => {
      toggle.classList.toggle("active", open);
      list.classList.toggle("active", open);
      if (bar) bar.classList.toggle("menu-open", open);
      document.body.style.overflow = open ? "hidden" : "";
    };

    toggle.addEventListener("click", () => setMenu(!list.classList.contains("active")));
    list.querySelectorAll("a").forEach(a => a.addEventListener("click", () => setMenu(false)));
    document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });
    window.addEventListener("resize", () => { if (window.innerWidth > 768) setMenu(false); });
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