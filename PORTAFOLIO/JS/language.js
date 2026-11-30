// ===== TRADUCCIÓN =====
function getValue(obj, path) {
  return path.split(".").reduce((o, k) => (o ? o[k] : undefined), obj);
}

function translatePage(lang) {
  const dict = translations[lang];
  if (!dict) return;

  document.documentElement.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const value = getValue(dict, el.dataset.i18n);
    if (value === undefined) return;               // si falta la clave, deja el texto como está

    // data-i18n-html => el texto lleva etiquetas (<br>, <span>)
    if (el.hasAttribute("data-i18n-html")) el.innerHTML = value;
    else el.textContent = value;
  });
}

// ===== SELECTOR PERSONALIZADO =====
const selector = document.getElementById("langSelector");
const selected = selector.querySelector(".lang_selected");
const options  = selector.querySelector(".lang_options");

// abrir / cerrar
selected.addEventListener("click", () => {
  selector.classList.toggle("active");
});

// seleccionar idioma
options.querySelectorAll("li").forEach(option => {
  option.addEventListener("click", () => {
    const lang = option.dataset.value;

    selected.innerHTML = option.innerHTML;

    try { localStorage.setItem("lang", lang); } catch (e) {}
    translatePage(lang);

    selector.classList.remove("active");
  });
});

// cerrar al hacer click fuera
document.addEventListener("click", e => {
  if (!selector.contains(e.target)) selector.classList.remove("active");
});

// cargar idioma guardado
let savedLang = "es";
try { savedLang = localStorage.getItem("lang") || "es"; } catch (e) {}
if (!translations[savedLang]) savedLang = "es";

const defaultOption = options.querySelector(`[data-value="${savedLang}"]`);
if (defaultOption) selected.innerHTML = defaultOption.innerHTML;

translatePage(savedLang);