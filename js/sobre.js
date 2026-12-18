// Splash
window.addEventListener("load", () => {
  setTimeout(
    () => document.querySelector(".splash").classList.add("display-none"),
    1600,
  );
});

// Hamburger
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

// Reveal on scroll
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) e.target.classList.add("visible");
    });
  },
  { threshold: 0.15 },
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

// Alternancia entre images hero

const heroImages = [
  "images/Fachada/0 - Fachada - Imagem 3.jpg",
  "images/residenciaTop/1 - Sala de Estar - Imagem 1.jpg",
  "images/sauna.jpg",
  "images/Marimbás - Lounge do Clube.jpg",
  "images/Imagem fachada piscina 2.jpeg",
  "images/residenciaTop/7 - Suite Master - Imagem 1.jpg",
  "images/azzurra-geely-fachada-noite.webp",
];
function getRandomHeroImage() {
  const lastImage = sessionStorage.getItem("lastHeroImage");

  // Se só houver 1 imagem no array, não tem como evitar repetição
  if (heroImages.length <= 1) {
    return heroImages[0];
  }

  let novaImagem;
  do {
    novaImagem = heroImages[Math.floor(Math.random() * heroImages.length)];
  } while (novaImagem === lastImage);

  sessionStorage.setItem("lastHeroImage", novaImagem);
  return novaImagem;
}

const hero = document.querySelector(".hero");
const randomImage = getRandomHeroImage();

hero.style.backgroundImage = `
  linear-gradient(
    180deg,
    rgba(27, 46, 35, 0.75) 0%,
    rgba(27, 46, 35, 0.55) 60%,
    rgba(27, 46, 35, 0.85) 100%
  ),
  url("${randomImage}")
`;
