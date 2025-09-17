/* -----------------------------
   CONTACT FORM DEMO FILL
----------------------------- */
const demoBtn = document.getElementById("demoFill");
if (demoBtn) {
  demoBtn.addEventListener("click", () => {
    document.getElementById("c-name").value = "John Doe";
    document.getElementById("c-email").value = "john@example.com";
    document.getElementById("c-org").value = "Pharmacy XYZ";
    document.getElementById("c-msg").value = "I would like to request a pilot for Pharma ReLoop at our location.";
  });
}

/* -----------------------------
   CONTACT FORM SUBMIT (STATIC DEMO)
----------------------------- */
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", e => {
    e.preventDefault();
    alert("Form submitted! (Demo mode — connect to backend for live submissions.)");
    contactForm.reset();
  });
}


document.addEventListener("DOMContentLoaded", () => {
  const demoBtn = document.getElementById("demoFill");
  const form = document.getElementById("contactForm");

  // Fill demo data
  demoBtn.addEventListener("click", () => {
    document.getElementById("c-name").value = "John Doe";
    document.getElementById("c-email").value = "johndoe@example.com";
    document.getElementById("c-org").value = "Pharma Pilot Inc.";
    document.getElementById("c-msg").value = "I am interested in a pilot program and would like more info.";
  });

  // Optional: Prevent default submission (demo only)
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Form submitted! (Demo - integrate your backend)");
    form.reset();
  });
});
