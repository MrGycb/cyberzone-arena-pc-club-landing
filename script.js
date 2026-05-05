const navToggle = document.querySelector("[data-nav-toggle]");
const nav = document.querySelector("[data-nav]");

if (navToggle && nav) {
  navToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      nav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });
}

const revealItems = document.querySelectorAll(".reveal");

function revealVisibleItems() {
  revealItems.forEach((item) => {
    const rect = item.getBoundingClientRect();
    const isVisible = rect.top < window.innerHeight * 0.95 && rect.bottom > 0;

    if (isVisible) {
      item.classList.add("is-visible");
    }
  });
}

function revealHashTarget() {
  if (!window.location.hash) return;

  const target = document.querySelector(window.location.hash);
  if (!target) return;

  if (target.classList.contains("reveal")) {
    target.classList.add("is-visible");
  }

  target.querySelectorAll(".reveal").forEach((item) => item.classList.add("is-visible"));
}

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealItems.forEach((item) => observer.observe(item));
  requestAnimationFrame(() => {
    revealHashTarget();
    revealVisibleItems();
  });
  window.addEventListener("load", () => {
    revealHashTarget();
    revealVisibleItems();
  });
  window.addEventListener("hashchange", () => {
    requestAnimationFrame(() => {
      revealHashTarget();
      revealVisibleItems();
    });
  });
  window.addEventListener("scroll", revealVisibleItems, { passive: true });
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

const bookingForm = document.querySelector("[data-booking-form]");
const formStatus = document.querySelector("[data-form-status]");

if (bookingForm && formStatus) {
  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formStatus.textContent = "Заявка принята. Администратор свяжется с вами для подтверждения.";
    bookingForm.reset();
  });
}

if (window.lucide) {
  window.lucide.createIcons();
}
