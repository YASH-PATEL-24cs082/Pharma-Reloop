document.addEventListener("DOMContentLoaded", () => {
  /* -----------------------------
     MOBILE NAV TOGGLE
  ----------------------------- */
  const navToggle = document.querySelector(".nav-toggle");
  const navMenu = document.querySelector(".nav");
  
  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", isOpen);
    });
  }

  /* -----------------------------
     COUNTER ANIMATION
  ----------------------------- */
  const counters = [
    { id: "count-waste", target: 500 },   // tons collected
    { id: "count-plastic", target: 400 }, // tons recycled
    { id: "count-users", target: 100000 },// citizens engaged
    { id: "count-co2", target: 1200 }     // CO₂ saved
  ];

  function animateCounter(el, target, duration = 2000) {
    let start = 0;
    const stepTime = Math.max(Math.floor(duration / target), 20);
    const counter = setInterval(() => {
      start += Math.ceil(target / (duration / stepTime));
      if (start >= target) {
        start = target;
        clearInterval(counter);
      }
      el.textContent = start.toLocaleString();
    }, stepTime);
  }

  // Trigger when section comes into view
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        counters.forEach(({ id, target }) => {
          const el = document.getElementById(id);
          if (el && !el.dataset.animated) {
            animateCounter(el, target);
            el.dataset.animated = "true";
          }
        });
        observer.disconnect(); // run only once
      }
    });
  }, { threshold: 0.4 });

  const heroCard = document.querySelector(".card.glass");
  if (heroCard) observer.observe(heroCard);
});
