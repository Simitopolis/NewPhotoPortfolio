
const photographs = [
  { src: "images/hero6.jpg", title: "Portraits" },
  { src: "images/hero1.jpg", title: "Motion" },
  { src: "images/hero18.jpg", title: "Studio" },
  { src: "images/hero7.jpg", title: "Studio" },
  { src: "images/hero8.jpg", title: "Lifestyle" },
  { src: "images/hero16.jpg", title: "People" },
  { src: "images/hero10.jpg", title: "Moments" },
  { src: "images/hero9.png", title: "Fashion" },
  { src: "images/hero15.jpg", title: "Passion" },
  { src: "images/hero.jpg", title: "Stories" },
  { src: "images/hero5.jpg", title: "Portraits" },
  { src: "images/hero3.jpg", title: "Studio" }
];

const gallery = document.querySelector("#gallery");

// CREATE GALLERY

photographs.forEach((photo, index) => {
  const card = document.createElement("figure");

  card.className = "gallery-card reveal";

  card.innerHTML = `
    <button type="button" data-index="${index}"
      aria-label="View ${photo.title} photograph">
      <img
        src="${photo.src}"
        alt="${photo.title} photography"
        loading="lazy"
      >
    </button>
    <figcaption>
      <span>${photo.title}</span>
      <span>${String(index + 1).padStart(2, "0")}</span>
    </figcaption>
  `;

  gallery.appendChild(card);
});

// SCROLL REVEAL

const reducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

if (!reducedMotion && "IntersectionObserver" in window) {

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.05 }
  );

  document.body.classList.add("motion-enabled");

  document.querySelectorAll(".reveal").forEach(
    (element) => observer.observe(element)
  );
}

// MOUSE PARALLAX

const collage = document.querySelector(".hero-collage");
const prints = document.querySelectorAll(".print");

if (
  collage &&
  !reducedMotion &&
  window.matchMedia("(pointer: fine)").matches
) {

  collage.addEventListener("pointermove", (event) => {

    const rect = collage.getBoundingClientRect();

    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    prints.forEach((print, index) => {

      const strength = (index + 1) * 18;

      print.style.setProperty("--x", `${x * strength}px`);
      print.style.setProperty("--y", `${y * strength}px`);

    });
  });

  collage.addEventListener("pointerleave", () => {

    prints.forEach((print) => {
      print.style.setProperty("--x", "0px");
      print.style.setProperty("--y", "0px");
    });

  });
}

// FULLSCREEN PHOTO VIEWER

const lightbox = document.querySelector("#lightbox");
const lightboxImage = lightbox.querySelector("img");
const counter = lightbox.querySelector(".photo-counter");

let currentPhoto = 0;

function showPhoto(index) {

  currentPhoto =
    (index + photographs.length) % photographs.length;

  const photo = photographs[currentPhoto];

  lightboxImage.src = photo.src;
  lightboxImage.alt = `${photo.title} photography`;

  counter.textContent =
    `${currentPhoto + 1} / ${photographs.length} — ${photo.title}`;
}

gallery.addEventListener("click", (event) => {

  const button = event.target.closest("button[data-index]");

  if (!button) return;

  showPhoto(Number(button.dataset.index));

  lightbox.showModal();
});

lightbox.querySelector(".close-lightbox")
  .addEventListener("click", () => lightbox.close());

lightbox.querySelector(".previous-photo")
  .addEventListener("click", () => showPhoto(currentPhoto - 1));

lightbox.querySelector(".next-photo")
  .addEventListener("click", () => showPhoto(currentPhoto + 1));

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) lightbox.close();
});

document.addEventListener("keydown", (event) => {

  if (!lightbox.open) return;

  if (event.key === "ArrowRight") {
    showPhoto(currentPhoto + 1);
  }

  if (event.key === "ArrowLeft") {
    showPhoto(currentPhoto - 1);
  }
});
