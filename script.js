gsap.registerPlugin(ScrollTrigger);

/* =========================
   SMOOTH SCROLL (LENIS)
========================= */
const lenis = new Lenis({
  smooth: true,
  lerp: 0.08
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

/* =========================
   SCENE 1 – TEXT PER KATA
========================= */
const text = document.querySelector(".hero-text");
const words = text.innerText.split(" ");

text.innerHTML = words
  .map(word => `<span>${word}&nbsp;</span>`)
  .join("");

gsap.to(".hero-text span", {
  scrollTrigger: {
    trigger: ".scene-1",
    start: "top top",
    end: "+=150%",
    scrub: true,
    pin: true
  },
  opacity: 1,
  y: 0,
  filter: "blur(0px)",
  stagger: 0.15,
  ease: "power3.out"
});

/* Background movement */
gsap.to(".scene-1", {
  scrollTrigger: {
    trigger: ".scene-1",
    start: "top top",
    end: "+=150%",
    scrub: true
  },
  backgroundSize: "100%",
  ease: "none"
});

/* =========================
   SCENE 2
========================= */
gsap.to(".section-text", {
  scrollTrigger: {
    trigger: ".scene-2",
    start: "top center",
    end: "top top",
    scrub: true
  },
  opacity: 1,
  y: 0,
  ease: "power3.out"
});

/* Fade scene 1 out */
gsap.to(".scene-1", {
  scrollTrigger: {
    trigger: ".scene-2",
    start: "top bottom",
    end: "top top",
    scrub: true
  },
  opacity: 0.3
});

/* =========================
   SCENE 3
========================= */
gsap.to(".big-text", {
  scrollTrigger: {
    trigger: ".scene-3",
    start: "top top",
    end: "+=150%",
    scrub: true,
    pin: true
  },
  scale: 0.7,
  opacity: 0.4,
  ease: "power3.out"
});

/* =========================
   SCENE 4 – CTA
========================= */
gsap.to(".cta", {
  scrollTrigger: {
    trigger: ".scene-4",
    start: "top 70%",
    end: "top 40%",
    scrub: true
  },
  opacity: 1,
  y: 0,
  ease: "power3.out"
});

/* =========================
   GLOBAL OPTIMIZATION
========================= */
ScrollTrigger.config({
  ignoreMobileResize: true
});
