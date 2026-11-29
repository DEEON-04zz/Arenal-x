document.querySelectorAll(".tour-slider").forEach(slider => {

  const images = slider.querySelectorAll("img");
  const dots = slider.querySelectorAll(".dot");

  dots.forEach(dot => {
    dot.addEventListener("click", () => {

      images.forEach(img => img.classList.remove("active"));
      dots.forEach(d => d.classList.remove("active"));

      const index = dot.dataset.index;

      images[index].classList.add("active");
      dot.classList.add("active");

    });
  });

});