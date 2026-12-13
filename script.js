const menuButton = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

navLinks.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
});

const filters = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".product-card");

filters.forEach((filter) => {
  filter.addEventListener("click", () => {
    filters.forEach((item) => item.classList.remove("active"));
    filter.classList.add("active");
    const category = filter.dataset.filter;

    cards.forEach((card) => {
      card.classList.toggle(
        "hidden",
        category !== "all" && card.dataset.category !== category
      );
    });
  });
});

const cartCount = document.querySelector(".cart-count");
const toast = document.querySelector(".toast");
let count = 0;
let toastTimer;

document.querySelectorAll(".add-btn").forEach((button) => {
  button.addEventListener("click", () => {
    count += 1;
    cartCount.textContent = String(count);
    toast.textContent = `${button.dataset.name} 已加入購物車`;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 1800);
  });
});
