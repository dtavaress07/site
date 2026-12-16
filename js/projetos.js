const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  navMenu.classList.toggle("active");
});

document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navMenu.classList.remove("active");
  });
});

const track = document.getElementById("carouselTrack");
const slides = track.querySelectorAll(".slide");
const thumbs = document.querySelectorAll(".thumb");
const prev = document.querySelector(".carousel-btn.prev");
const next = document.querySelector(".carousel-btn.next");
const current = document.querySelector(".slide-counter .current");
const total = document.querySelector(".slide-counter .total");
let index = 0;
total.textContent = String(slides.length).padStart(2, "0");

function go(i) {
  index = (i + slides.length) % slides.length;
  track.style.transform = `translateX(-${index * 100}%)`;
  slides.forEach((s, k) => s.classList.toggle("is-active", k === index));
  thumbs.forEach((t, k) => t.classList.toggle("is-active", k === index));
  current.textContent = String(index + 1).padStart(2, "0");
}
prev.addEventListener("click", () => go(index - 1));
next.addEventListener("click", () => go(index + 1));
thumbs.forEach((t) =>
  t.addEventListener("click", () => go(parseInt(t.dataset.index, 10))),
);
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") go(index - 1);
  if (e.key === "ArrowRight") go(index + 1);
});

// Deslizar com o dedo (celular/tablet)
let touchX = null;
let touchY = null;
track.parentElement.addEventListener(
  "touchstart",
  (e) => {
    touchX = e.touches[0].clientX;
    touchY = e.touches[0].clientY;
  },
  { passive: true },
);
track.parentElement.addEventListener("touchend", (e) => {
  if (touchX === null) return;
  const dx = e.changedTouches[0].clientX - touchX;
  const dy = e.changedTouches[0].clientY - touchY;
  if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) go(index + (dx < 0 ? 1 : -1));
  touchX = touchY = null;
});
