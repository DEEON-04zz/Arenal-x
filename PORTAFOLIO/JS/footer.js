const footer = document.querySelector(".footer")

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      footer.classList.add("show")
    }
  })
})

observer.observe(footer)