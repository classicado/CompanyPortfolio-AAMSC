const nav = document.querySelector(".site-nav");
const toggle = document.querySelector(".nav-toggle");
const page = document.body.dataset.page;

if (nav && toggle) {
  toggle.addEventListener("click", () => {
    const expanded = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!expanded));
    nav.classList.toggle("is-open");
  });
}

document.querySelectorAll(".site-nav a").forEach((link) => {
  const href = link.getAttribute("href");
  if (
    (page === "home" && href === "index.html") ||
    href === `${page}.html`
  ) {
    link.classList.add("is-active");
  }
});
