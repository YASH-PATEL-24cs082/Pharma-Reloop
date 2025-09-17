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
     COUNTER ANIMATION (homepage only)
  ----------------------------- */
  const counters = [
    { id: "count-waste", target: 500 },
    { id: "count-plastic", target: 400 },
    { id: "count-users", target: 100000 },
    { id: "count-co2", target: 1200 }
  ];

  const heroCard = document.querySelector(".card.glass");
  if (heroCard) {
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
          observer.disconnect();
        }
      });
    }, { threshold: 0.4 });
    observer.observe(heroCard);
  }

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

  /* -----------------------------
     BAR CHART ANIMATION (Business page)
  ----------------------------- */
  const barCharts = document.querySelectorAll(".bar-chart");
  barCharts.forEach(chart => {
    const values = JSON.parse(chart.dataset.values);
    const labels = JSON.parse(chart.dataset.labels);
    chart.innerHTML = ""; 
    values.forEach((val, idx) => {
      const bar = document.createElement("div");
      bar.classList.add("bar", `bar-${idx}`);
      bar.style.height = "0%";
      bar.innerHTML = `<span>${labels[idx]}</span>`;
      chart.appendChild(bar);
      setTimeout(() => {
        bar.style.transition = "height 1.2s ease-out";
        bar.style.height = `${val}%`;
      }, 100);
    });
  });

  /* -----------------------------
     CONTACT PAGE DEMO FILL
  ----------------------------- */
  const demoBtn = document.getElementById("demoFill");
  if (demoBtn) {
    demoBtn.addEventListener("click", () => {
      document.getElementById("c-name").value = "John Doe";
      document.getElementById("c-email").value = "john@example.com";
      document.getElementById("c-org").value = "Pharmacy College";
      document.getElementById("c-msg").value = "Hello, I would like to request a pilot program for Pharma ReLoop.";
    });
  }

  /* -----------------------------
     CONTACT FORM SUBMIT (static demo)
  ----------------------------- */
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", e => {
      e.preventDefault();
      alert("Demo form submitted! Connect to backend for live functionality.");
      contactForm.reset();
    });
  }
});

document.addEventListener("DOMContentLoaded", () => {
  const steps = document.querySelectorAll(".step");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
      }
    });
  }, {
    threshold: 0.2
  });

  steps.forEach(step => observer.observe(step));
});
