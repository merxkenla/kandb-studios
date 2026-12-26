const menuButton = document.querySelector(".menu-button");
const mobileMenu = document.querySelector(".mobile-menu");

menuButton?.addEventListener("click", () => {
  const isOpen = menuButton.classList.toggle("open");
  mobileMenu.classList.toggle("open", isOpen);
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".mobile-menu a").forEach((link) => {
  link.addEventListener("click", () => {
    menuButton.classList.remove("open");
    mobileMenu.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

const filters = document.querySelectorAll(".filter");
const offers = document.querySelectorAll(".offer-card");

filters.forEach((filter) => {
  filter.addEventListener("click", () => {
    filters.forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-selected", "false");
    });
    filter.classList.add("active");
    filter.setAttribute("aria-selected", "true");

    const selected = filter.dataset.filter;
    offers.forEach((offer) => {
      offer.classList.toggle(
        "hidden",
        selected !== "all" && offer.dataset.category !== selected
      );
    });
  });
});

document.getElementById("year").textContent = new Date().getFullYear();
