// Inisialisasi AOS
AOS.init({
  once: true,
  easing: 'ease-in-out',
});

// GSAP Hero Animation
gsap.from(".hero h1", {
  y: 50,
  opacity: 0,
  duration: 1,
  delay: 0.3
});

gsap.from(".hero p", {
  y: 30,
  opacity: 0,
  duration: 1,
  delay: 0.6
});

gsap.from(".hero a", {
  scale: 0.8,
  opacity: 0,
  duration: 0.8,
  delay: 0.9
});
