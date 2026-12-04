const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

const rootStyle = document.documentElement.style;
window.addEventListener("pointermove", (e) => {
  rootStyle.setProperty("--mx", `${e.clientX}px`);
  rootStyle.setProperty("--my", `${e.clientY}px`);
}, { passive: true });

document.querySelectorAll(".magic-card, .magic-panel").forEach((el) => {
  el.addEventListener("pointermove", (e) => {
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--lx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--ly", `${e.clientY - rect.top}px`);
  }, { passive: true });
});

const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach((el) => observer.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("is-visible"));
}
