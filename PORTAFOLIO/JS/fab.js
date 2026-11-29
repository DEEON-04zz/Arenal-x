document.addEventListener("DOMContentLoaded", () => {

  const fab = document.querySelector(".fab")
  const btn = document.getElementById("fabBtn")

  if(btn && fab){
    btn.addEventListener("click", () => {
      fab.classList.toggle("active")
    })
  }

})