// ── MODAL ────────────────────────────────────────────────
const btnUnirse = document.getElementById('btnUnirse')
const modalOverlay = document.getElementById('modalOverlay')
const modalClose = document.getElementById('modalClose')
const modalForm = document.getElementById('modalForm')
const modalSuccess = document.getElementById('modalSuccess')

// Abrir modal
btnUnirse.addEventListener('click', (e) => {
  e.preventDefault()
  modalOverlay.classList.add('active')
})

// Cerrar con X
modalClose.addEventListener('click', () => {
  modalOverlay.classList.remove('active')
})

// Cerrar al hacer clic fuera del modal
modalOverlay.addEventListener('click', (e) => {
  if (e.target === modalOverlay) {
    modalOverlay.classList.remove('active')
  }
})

// Cerrar con tecla Escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    modalOverlay.classList.remove('active')
  }
})

// Envío del formulario
modalForm.addEventListener('submit', (e) => {
  e.preventDefault()
  modalForm.style.display = 'none'
  modalSuccess.style.display = 'block'

  setTimeout(() => {
    modalOverlay.classList.remove('active')
    modalForm.style.display = 'block'
    modalSuccess.style.display = 'none'
    modalForm.reset()
  }, 2000)
})

// ── MENÚ TABS ─────────────────────────────────────────────
function filtrarMenu(categoria, boton) {
  document.querySelectorAll('.menu__tab').forEach(t => t.classList.remove('activo'))
  boton.classList.add('activo')

  document.querySelectorAll('.menu__card').forEach(card => {
    card.style.display = card.dataset.cat === categoria ? 'block' : 'none'
  })
}

// ── CARRUSEL OPINIONES ────────────────────────────────────
const carrusel = document.getElementById('carrusel')
const flechaIzq = document.getElementById('flechaIzq')
const flechaDer = document.getElementById('flechaDer')
const dotsContainer = document.getElementById('dots')

const cards = document.querySelectorAll('.opinion__card')
const visibles = 4
const total = cards.length - visibles
let actual = 0

// Crear dots
cards.forEach((_, i) => {
  if (i <= total) {
    const dot = document.createElement('div')
    dot.classList.add('opiniones__dot')
    if (i === 0) dot.classList.add('activo')
    dot.addEventListener('click', () => mover(i))
    dotsContainer.appendChild(dot)
  }
})

function mover(index) {
  actual = Math.max(0, Math.min(index, total))
  const cardWidth = cards[0].offsetWidth + 16
  carrusel.style.transform = `translateX(-${actual * cardWidth}px)`

  document.querySelectorAll('.opiniones__dot').forEach((d, i) => {
    d.classList.toggle('activo', i === actual)
  })
}

flechaDer.addEventListener('click', () => mover(actual + 1))
flechaIzq.addEventListener('click', () => mover(actual - 1))