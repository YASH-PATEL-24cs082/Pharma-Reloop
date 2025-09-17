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
     IMPACT CIRCULAR METRICS ANIMATION
  ----------------------------- */
  const metrics = document.querySelectorAll(".metric-circle");
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        metrics.forEach(circle => {
          const percent = parseInt(circle.dataset.percent);
          let current = 0;
          const span = circle.querySelector("span");
          const step = Math.ceil(percent / 50);
          const interval = setInterval(() => {
            current += step;
            if (current >= percent) current = percent;
            span.textContent = current + "%";
            circle.style.background = `conic-gradient(#06b6d4 0% ${current}%, #e2e8f0 ${current}% 100%)`;
            if (current >= percent) clearInterval(interval);
          }, 25);
        });
        observer.disconnect();
      }
    });
  }, { threshold: 0.3 });

  metrics.forEach(circle => observer.observe(circle));

  /* -----------------------------
     COUNTER LARGE (CO2 saved)
  ----------------------------- */
  const counters = document.querySelectorAll(".counter-large");
  counters.forEach(counter => {
    const target = parseInt(counter.dataset.target);
    let current = 0;
    const step = Math.ceil(target / 100);
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const interval = setInterval(() => {
            current += step;
            if (current >= target) current = target;
            counter.textContent = current.toLocaleString();
            if (current >= target) clearInterval(interval);
          }, 20);
          observer.disconnect();
        }
      });
    }, { threshold: 0.3 });
    observer.observe(counter);
  });
});
