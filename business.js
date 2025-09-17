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

  /* -----------------------------
     BAR CHART ANIMATION
  ----------------------------- */
  const barCharts = document.querySelectorAll(".bar-chart");

  barCharts.forEach(chart => {
    const values = JSON.parse(chart.dataset.values);
    const labels = JSON.parse(chart.dataset.labels);
    chart.innerHTML = ""; // clear placeholder
    values.forEach((val, idx) => {
      const bar = document.createElement("div");
      bar.classList.add("bar", `bar-${idx}`);
      bar.style.height = "0%";
      bar.innerHTML = `<span>${labels[idx]}</span>`;
      chart.appendChild(bar);

      // Animate bar height
      setTimeout(() => {
        bar.style.transition = "height 1.2s ease-out";
        bar.style.height = `${val}%`;
      }, 100);
    });
  });
});
// Animate Bar Chart
document.addEventListener("DOMContentLoaded", () => {
  const chart = document.querySelector(".bar-chart");
  if (!chart) return;

  const values = JSON.parse(chart.dataset.values);
  const labels = JSON.parse(chart.dataset.labels);

  chart.innerHTML = values.map((val, i) => `
    <div class="bar-wrap">
      <div class="bar" style="--target-height: ${val}%"></div>
      <span class="bar-label">${labels[i]} (${val}%)</span>
    </div>
  `).join("");

  // Animate bars from 0 to target height
  const bars = chart.querySelectorAll(".bar");
  bars.forEach(bar => {
    const height = bar.style.getPropertyValue("--target-height");
    bar.style.height = "0";
    setTimeout(() => {
      bar.style.height = height;
    }, 50);
  });
});
