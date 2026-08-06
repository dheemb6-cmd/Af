// Dear Self — shared site behavior

document.addEventListener("DOMContentLoaded", () => {
  // Newsletter forms just confirm — no backend on a static shop.
  document.querySelectorAll(".newsletter-form").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      showToast("You're on the list. First note lands soon.");
      form.reset();
    });
  });

  // Mobile nav toggle
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", () => {
      links.classList.toggle("nav-links--open");
    });
  }
});
