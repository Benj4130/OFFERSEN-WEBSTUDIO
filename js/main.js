const navToggle = document.querySelector(".nav-toggle");
const mainNav = document.querySelector(".main-nav");

if (navToggle && mainNav) {
  navToggle.addEventListener("click", () => {
    const open = mainNav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(open));
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

document.querySelectorAll(".choose-package").forEach((button) => {
  button.addEventListener("click", () => {
    const packageField = document.getElementById("package");
    if (packageField) {
      packageField.value = button.dataset.package || "";
      packageField.style.borderColor = "#7b5c45";
    }
    document.getElementById("kontakt")?.scrollIntoView({ behavior: "smooth" });
  });
});

document.querySelectorAll(".faq-item").forEach((item) => {
  const button = item.querySelector(".faq-question");
  button?.addEventListener("click", () => {
    const open = item.classList.contains("open");
    document.querySelectorAll(".faq-item").forEach((other) => {
      other.classList.remove("open");
      other.querySelector(".faq-question")?.setAttribute("aria-expanded", "false");
    });
    if (!open) {
      item.classList.add("open");
      button.setAttribute("aria-expanded", "true");
    }
  });
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 },
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

const form = document.getElementById("quoteForm");
const success = document.getElementById("formSuccess");

if (form && success) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const data = new FormData(form);

    const res = await fetch(form.action, {
      method: "POST",
      body: data,
      headers: { Accept: "application/json" },
    });

    if (res.ok) {
      success.hidden = false;
      form.reset();
    }
  });
}
document.querySelectorAll(".before-after").forEach((container) => {
  const slider = container.querySelector(".slider");
  const afterImg = container.querySelector(".img-after");
  const line = container.querySelector(".slider-line");

  slider.addEventListener("input", (e) => {
    const value = e.target.value;

    afterImg.style.width = value + "%";
    line.style.left = value + "%";
  });
});
document.querySelectorAll(".before-after").forEach((container) => {
  const slider = container.querySelector(".slider");
  const afterImg = container.querySelector(".img-after");
  const line = container.querySelector(".slider-line");

  slider.addEventListener("input", (e) => {
    const value = e.target.value;
    afterImg.style.width = value + "%";
    line.style.left = value + "%";
  });
});
document.querySelectorAll(".before-after").forEach((container) => {
  const afterImg = container.querySelector(".img-after");
  const line = container.querySelector(".slider-line");

  function update(x) {
    const rect = container.getBoundingClientRect();
    const pct = Math.min(Math.max(((x - rect.left) / rect.width) * 100, 0), 100);
    afterImg.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
    line.style.left = pct + "%";
  }

  let dragging = false;

  container.addEventListener("mousedown", (e) => {
    dragging = true;
    update(e.clientX);
  });
  window.addEventListener("mousemove", (e) => {
    if (dragging) update(e.clientX);
  });
  window.addEventListener("mouseup", () => (dragging = false));

  // Touch
  container.addEventListener(
    "touchstart",
    (e) => {
      dragging = true;
      update(e.touches[0].clientX);
    },
    { passive: true },
  );
  window.addEventListener(
    "touchmove",
    (e) => {
      if (dragging) update(e.touches[0].clientX);
    },
    { passive: true },
  );
  window.addEventListener("touchend", () => (dragging = false));
});
