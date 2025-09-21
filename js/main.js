const menuBtn = document.getElementById("menu-btn");
const mobileMenu = document.getElementById("mobile-menu");

menuBtn.addEventListener("click", () => {
  mobileMenu.classList.toggle("hidden");
  mobileMenu.classList.toggle("flex");
});
module.exports = {
  content: ["./*.{html,js}"], // sizning fayllaringiz manzili
  darkMode: "class", // faqat shu kerak bo‘ladi
  theme: {
    extend: {},
  },
  plugins: [],
};
module.exports = {
  theme: {
    extend: {
      animation: {
        "spin-slow": "spin 8s linear infinite",
      },
    },
  },
};
document.addEventListener("DOMContentLoaded", () => {
  const orderButtons = document.querySelectorAll(".order-btn");
  const cart = document.getElementById("cart");
  const cartItems = document.getElementById("cart-items");
  const cartTotal = document.getElementById("cart-total");

  let total = 0;

  orderButtons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const card = e.target.closest(".pizza-card");
      const name = card.dataset.name;
      const priceText = card.querySelector(".price").textContent;
      const price = parseFloat(priceText);

      // Savatni ko‘rsatamiz
      cart.classList.remove("hidden");

      // Savatga item qo‘shamiz
      const li = document.createElement("li");
      li.className =
        "flex justify-between items-center bg-gray-100 px-3 py-2 rounded-lg";
      li.innerHTML = `
        <span>${name}</span>
        <span class="text-orange-500 font-semibold">${price.toFixed(2)} $</span>
      `;
      cartItems.appendChild(li);

      // Jami narxni yangilaymiz
      total += price;
      cartTotal.textContent = `$${total.toFixed(2)}`;
    });
  });
});
