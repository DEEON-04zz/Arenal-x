function getValue(obj, path){
  return path.split('.').reduce((o,i)=>o[i], obj)
}

function translatePage(lang){
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n
    const value = getValue(translations[lang], key)
    if(value) el.textContent = value
  })
}

// ===== SELECTOR PERSONALIZADO =====

const selector = document.getElementById("langSelector")
const selected = selector.querySelector(".lang_selected")
const options = selector.querySelector(".lang_options")

// abrir / cerrar
selected.addEventListener("click", () => {
  selector.classList.toggle("active")
})

// seleccionar idioma
options.querySelectorAll("li").forEach(option => {
  option.addEventListener("click", () => {

    const lang = option.dataset.value

    selected.innerHTML = option.innerHTML

    localStorage.setItem("lang", lang)
    translatePage(lang)

    selector.classList.remove("active")
  })
})

// cerrar al hacer click fuera
document.addEventListener("click", (e) => {
  if(!selector.contains(e.target)){
    selector.classList.remove("active")
  }
})

// cargar idioma guardado
const savedLang = localStorage.getItem("lang") || "es"

const defaultOption = options.querySelector(`[data-value="${savedLang}"]`)
if(defaultOption){
  selected.innerHTML = defaultOption.innerHTML
}

translatePage(savedLang)