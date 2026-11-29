document.querySelectorAll(".tour-slider").forEach(slider => {

  const track = slider.querySelector(".tour-slides");
  const images = slider.querySelectorAll("img");
  const dots = slider.querySelectorAll(".dot");

  let index = 0;

  function updateSlider() {
    track.style.transform = `translateX(-${index * 100}%)`;

    dots.forEach(dot => dot.classList.remove("active"));
    dots[index].classList.add("active");
  }

  function nextSlide() {
    index = (index + 1) % images.length;
    updateSlider();
  }

  let interval = setInterval(nextSlide, 4000);

  dots.forEach(dot => {
    dot.addEventListener("click", () => {
      index = Number(dot.dataset.index);
      updateSlider();

      clearInterval(interval);
      interval = setInterval(nextSlide, 4000);
    });
  });

  slider.addEventListener("mouseenter", () => clearInterval(interval));
  slider.addEventListener("mouseleave", () => {
    interval = setInterval(nextSlide, 4000);
  });

});