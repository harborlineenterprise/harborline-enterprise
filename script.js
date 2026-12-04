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

const campTrack = document.getElementById("campTrack");
const campViewport = document.getElementById("campViewport");
const campPrev = document.getElementById("campPrev");
const campNext = document.getElementById("campNext");
const campDots = Array.from(document.querySelectorAll(".camp-dot"));

if (campTrack && campPrev && campNext && campDots.length) {
  let activeSlide = 0;
  const totalSlides = campDots.length;

  const goToSlide = (idx) => {
    activeSlide = ((idx % totalSlides) + totalSlides) % totalSlides;
    campTrack.style.transform = `translateX(-${activeSlide * 100}%)`;
    campDots.forEach((dot, i) => {
      dot.classList.toggle("is-active", i === activeSlide);
    });
  };

  campPrev.addEventListener("click", () => goToSlide(activeSlide - 1));
  campNext.addEventListener("click", () => goToSlide(activeSlide + 1));
  campDots.forEach((dot, i) => {
    dot.addEventListener("click", () => goToSlide(i));
  });

  if (campViewport) {
    let startX = 0;
    campViewport.addEventListener("pointerdown", (e) => {
      startX = e.clientX;
    }, { passive: true });

    campViewport.addEventListener("pointerup", (e) => {
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 45) {
        goToSlide(dx < 0 ? activeSlide + 1 : activeSlide - 1);
      }
    }, { passive: true });
  }
}

const campCounter = document.getElementById("campCounter");
if (campTrack && campPrev && campNext && campDots.length) {
  const syncCounter = () => {
    const activeIndex = campDots.findIndex((d) => d.classList.contains("is-active"));
    if (campCounter && activeIndex >= 0) {
      campCounter.textContent = `0${activeIndex + 1} / 0${campDots.length}`;
    }
  };
  campPrev.addEventListener("click", () => setTimeout(syncCounter, 0));
  campNext.addEventListener("click", () => setTimeout(syncCounter, 0));
  campDots.forEach((d) => d.addEventListener("click", () => setTimeout(syncCounter, 0)));
  if (campViewport) {
    campViewport.addEventListener("pointerup", () => setTimeout(syncCounter, 0), { passive: true });
  }
}

(() => {
  const track = document.getElementById("campTrack");
  const viewport = document.getElementById("campViewport");
  const prevBtn = document.getElementById("campPrev");
  const nextBtn = document.getElementById("campNext");
  const inds = Array.from(document.querySelectorAll(".ref-ind"));

  if (!track || !prevBtn || !nextBtn || !inds.length) return;

  let index = 0;
  const total = inds.length;

  function renderSlide(nextIndex) {
    index = ((nextIndex % total) + total) % total;
    track.style.transform = `translateX(-${index * 100}%)`;
    inds.forEach((item, i) => {
      item.classList.toggle("is-active", i === index);
      item.setAttribute("aria-selected", i === index ? "true" : "false");
    });
  }

  prevBtn.addEventListener("click", () => renderSlide(index - 1));
  nextBtn.addEventListener("click", () => renderSlide(index + 1));
  inds.forEach((item, i) => {
    item.addEventListener("click", () => renderSlide(i));
  });

  if (viewport) {
    let startX = 0;
    viewport.addEventListener("pointerdown", (e) => {
      startX = e.clientX;
    }, { passive: true });
    viewport.addEventListener("pointerup", (e) => {
      const diff = e.clientX - startX;
      if (Math.abs(diff) > 40) {
        renderSlide(diff < 0 ? index + 1 : index - 1);
      }
    }, { passive: true });
  }
})();
