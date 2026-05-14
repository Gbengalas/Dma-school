const wrapper = document.querySelector(".slider-wrapper");
let scrollAmount = 0;

function slideCarousel() {
  const slideWidth = wrapper.querySelector("img").offsetWidth + 16;
  scrollAmount += slideWidth;

  if (scrollAmount >= wrapper.scrollWidth - wrapper.clientWidth) {
    scrollAmount = 0;
  }

  wrapper.style.transform = `translateX(-${scrollAmount}px)`;
}

setInterval(slideCarousel, 2500);
