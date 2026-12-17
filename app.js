function shoeArtwork(upper, accent, category) {
  const background = category === "Boots" ? "#e8e4dc" : category === "Sandals" ? "#f0e9df" : "#f0f0eb";
  const backdrop = category === "Running" ? "#e5e9df" : category === "Walking" ? "#e9e9e1" : background;
  const shoe = category === "Boots"
    ? `<path d="M197 174 294 180 305 287 350 322 430 350Q469 365 493 388L494 410Q467 426 424 422L145 407Q119 405 117 386 128 366 159 354L183 281Z" fill="${upper}"/><path d="m197 174 97 6 11 107-110-6Z" fill="${accent}" opacity=".72"/><path d="M191 279q45 31 106 18" fill="none" stroke="#fff" stroke-opacity=".48" stroke-width="8"/>`
    : category === "Sandals"
      ? `<path d="M155 369Q208 346 268 348q98 2 176 20 36 8 50 31l-4 22q-23 21-70 17l-260-21q-33-4-36-24 2-17 31-24Z" fill="${upper}"/><path d="m223 349 15-111q4-23 27-25 21 3 19 25l-3 116M332 354l38-96q9-22 31-15 17 10 5 31l-43 92" fill="none" stroke="${accent}" stroke-width="24" stroke-linecap="round"/><path d="M125 393q159 31 357 23" fill="none" stroke="#fff" stroke-opacity=".66" stroke-width="9"/>`
      : `<path d="M95 357q31-59 94-104l66-50q24-18 43 2l43 55q36 49 90 76l55 28q25 13 27 35l-18 18q-30 14-69 1l-57-17q-41-12-88-6-94 13-168-5-39-9-44-31 0-5 26-22Z" fill="${upper}"/><path d="m103 365q103 37 237 17 44-7 92 8l61 19q-17 21-54 21l-321-11q-44-2-45-24-1-12 30-30Z" fill="#f8f6ef"/><path d="m250 222 44 26-20 17-44-26m76 22 40 25-18 16-43-24m70 23 39 22-18 16-43-22" fill="none" stroke="${accent}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><path d="m144 321 41 8m-48 12 41 7" stroke="#fff" stroke-opacity=".42" stroke-width="7" stroke-linecap="round"/>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 700 620"><defs><linearGradient id="bg" x2="1" y2="1"><stop stop-color="${backdrop}"/><stop offset="1" stop-color="${background}"/></linearGradient><filter id="shadow" x="-30%" y="-30%" width="160%" height="180%"><feGaussianBlur stdDeviation="13"/></filter></defs><path fill="url(#bg)" d="M0 0h700v620H0z"/><circle cx="548" cy="155" r="127" fill="${accent}" opacity=".13"/><circle cx="114" cy="489" r="78" fill="${upper}" opacity=".08"/><ellipse cx="349" cy="438" rx="235" ry="25" fill="#4a4941" opacity=".17" filter="url(#shadow)"/><g transform="rotate(-8 350 330)">${shoe}</g><path d="M45 95h42m-21-21v42M585 485h28m-14-14v28" stroke="${accent}" stroke-width="3" stroke-linecap="round" opacity=".55"/></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

const products = [
  {
    id: "pace-runner", name: "The Pace Runner", category: "Running", price: 89, oldPrice: null,
    rating: 4.9, reviews: 284, badge: "BEST SELLER", colors: ["#d95d46", "#d9d4c8", "#303c36"],
    image: shoeArtwork("#d94e39", "#f7b19a", "Running")
  },
  {
    id: "cloud-knit", name: "Cloud Knit Sneaker", category: "Sneakers", price: 74, oldPrice: 92,
    rating: 4.8, reviews: 196, badge: "FEEL-GOOD FAVORITE", colors: ["#dfd9cf", "#4b5048", "#a9b5a5"],
    image: shoeArtwork("#d7d1c5", "#9d8064", "Sneakers")
  },
  {
    id: "weekend-low", name: "Weekend Low Top", category: "Sneakers", price: 68, oldPrice: null,
    rating: 4.7, reviews: 142, badge: null, colors: ["#e8e4dc", "#b8ab96", "#3c4540"],
    image: shoeArtwork("#f1eee8", "#52685a", "Sneakers")
  },
  {
    id: "roam-boot", name: "The Roam Boot", category: "Boots", price: 118, oldPrice: null,
    rating: 4.9, reviews: 87, badge: "MADE TO LAST", colors: ["#87664d", "#333b35"],
    image: shoeArtwork("#87664d", "#c5a27f", "Boots")
  },
  {
    id: "everyday-walk", name: "Everyday Walk", category: "Walking", price: 79, oldPrice: null,
    rating: 4.8, reviews: 213, badge: null, colors: ["#d7d2c8", "#526454", "#d2aa87"],
    image: shoeArtwork("#dfddd3", "#71826f", "Walking")
  },
  {
    id: "sunny-slide", name: "Sunny Day Slide", category: "Sandals", price: 46, oldPrice: 58,
    rating: 4.6, reviews: 104, badge: "JUST LANDED", colors: ["#d5a77e", "#d9d4c8", "#5a6858"],
    image: shoeArtwork("#c89d76", "#eee1d1", "Sandals")
  },
  {
    id: "trail-light", name: "Trail Light Hiker", category: "Running", price: 104, oldPrice: null,
    rating: 4.8, reviews: 76, badge: "LIGHTWEIGHT", colors: ["#74816b", "#d5b18a"],
    image: shoeArtwork("#71816b", "#c4a070", "Running")
  },
  {
    id: "soft-step", name: "Soft Step Slip-on", category: "Walking", price: 62, oldPrice: null,
    rating: 4.7, reviews: 159, badge: null, colors: ["#d5d0c7", "#68756a", "#b0876b"],
    image: shoeArtwork("#d3cfc5", "#778675", "Walking")
  },
  {
    id: "coast-sandal", name: "Coastline Sandal", category: "Sandals", price: 54, oldPrice: null,
    rating: 4.8, reviews: 91, badge: null, colors: ["#b78d6b", "#e7dfd1"],
    image: shoeArtwork("#e6dfd1", "#b48762", "Sandals")
  }
];

const grid = document.querySelector("#product-grid");
const searchInput = document.querySelector("#search-input");
const sortSelect = document.querySelector("#sort-select");
const productCount = document.querySelector("#product-count");
const emptyState = document.querySelector("#empty-state");
const activeFilters = document.querySelector("#active-filters");
const cart = new Map();
let toastTimer;

function getFilteredProducts() {
  const query = searchInput.value.trim().toLowerCase();
  const categories = [...document.querySelectorAll('input[name="category"]:checked')].map((input) => input.value);
  const price = document.querySelector('input[name="price"]:checked').value;
  const visible = products.filter((product) => {
    const matchesSearch = !query || `${product.name} ${product.category}`.toLowerCase().includes(query);
    const matchesCategory = categories.length === 0 || categories.includes(product.category);
    const matchesPrice = price === "all" ||
      (price === "under-75" && product.price < 75) ||
      (price === "75-100" && product.price >= 75 && product.price <= 100) ||
      (price === "over-100" && product.price > 100);
    return matchesSearch && matchesCategory && matchesPrice;
  });

  const sorters = {
    featured: (a, b) => products.indexOf(a) - products.indexOf(b),
    "price-low": (a, b) => a.price - b.price,
    "price-high": (a, b) => b.price - a.price,
    rating: (a, b) => b.rating - a.rating
  };
  return visible.sort(sorters[sortSelect.value]);
}

function renderProducts() {
  const visible = getFilteredProducts();
  grid.innerHTML = visible.map((product) => `
    <article class="product-card">
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ""}
        <button class="quick-add" type="button" data-add="${product.id}" aria-label="Add ${product.name} to bag">Quick add <span aria-hidden="true">+</span></button>
      </div>
      <div class="product-info">
        <p class="product-category">${product.category}</p>
        <div class="product-title-row"><h3 class="product-title">${product.name}</h3><div class="product-price">${product.oldPrice ? `<del>$${product.oldPrice}</del>` : ""}$${product.price}</div></div>
        <div class="product-rating" aria-label="${product.rating} out of 5 stars">★★★★★ <span>${product.rating} (${product.reviews})</span></div>
        <div class="color-swatches" aria-label="${product.colors.length} colors available">${product.colors.map((color) => `<span class="swatch" style="background:${color}" aria-hidden="true"></span>`).join("")}</div>
      </div>
    </article>
  `).join("");
  grid.hidden = visible.length === 0;
  emptyState.hidden = visible.length !== 0;
  productCount.textContent = visible.length === products.length
    ? `Showing our most-loved styles · ${visible.length} pairs`
    : `${visible.length} ${visible.length === 1 ? "pair" : "pairs"} to explore`;
  renderActiveFilters();
}

document.querySelector(".hero-visual > img").src = products[0].image;

function renderActiveFilters() {
  const categories = [...document.querySelectorAll('input[name="category"]:checked')];
  const price = document.querySelector('input[name="price"]:checked');
  const chips = categories.map((input) =>
    `<span class="filter-chip">${input.value}<button type="button" data-remove-category="${input.value}" aria-label="Remove ${input.value} filter">×</button></span>`
  );
  if (price.value !== "all") {
    const label = { "under-75": "Under $75", "75-100": "$75 – $100", "over-100": "$100 & up" }[price.value];
    chips.push(`<span class="filter-chip">${label}<button type="button" data-remove-price aria-label="Remove price filter">×</button></span>`);
  }
  activeFilters.innerHTML = chips.join("");
}

function resetFilters() {
  document.querySelectorAll('input[name="category"]').forEach((input) => { input.checked = false; });
  document.querySelector('input[name="price"][value="all"]').checked = true;
  searchInput.value = "";
  sortSelect.value = "featured";
  renderProducts();
}

function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("toast-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("toast-visible"), 2200);
}

function updateCart() {
  const count = [...cart.values()].reduce((sum, item) => sum + item.quantity, 0);
  document.querySelector("#cart-count").textContent = count;
  document.querySelector("#cart-button").setAttribute("aria-label", `Shopping bag, ${count} ${count === 1 ? "item" : "items"}`);
  document.querySelector("#drawer-count").textContent = `(${count})`;
  document.querySelector("#cart-empty").hidden = count > 0;
  document.querySelector("#cart-footer").hidden = count === 0;
  document.querySelector("#cart-items").innerHTML = [...cart.values()].map(({ product, quantity }) => `
    <div class="cart-line">
      <img src="${product.image}" alt="">
      <div class="cart-line-info"><strong>${product.name}</strong><small>${product.category} · $${product.price}</small>
        <div class="quantity-control">
          <button type="button" data-quantity="${product.id}" data-change="-1" aria-label="Remove one ${product.name}">−</button>
          <span>${quantity}</span>
          <button type="button" data-quantity="${product.id}" data-change="1" aria-label="Add one ${product.name}">+</button>
        </div>
      </div>
      <span class="cart-line-price">$${product.price * quantity}</span>
    </div>
  `).join("");
  const subtotal = [...cart.values()].reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  document.querySelector("#cart-subtotal").textContent = `$${subtotal}`;
}

function openCart() {
  document.querySelector("#cart-overlay").hidden = false;
  document.body.classList.add("cart-open");
  document.querySelector("#close-cart").focus();
}

function closeCart() {
  document.querySelector("#cart-overlay").hidden = true;
  document.body.classList.remove("cart-open");
  document.querySelector("#cart-button").focus();
}

document.querySelector("#search-form").addEventListener("submit", (event) => {
  event.preventDefault();
  renderProducts();
  document.querySelector("#products").scrollIntoView({ behavior: "smooth" });
});
searchInput.addEventListener("input", renderProducts);
sortSelect.addEventListener("change", renderProducts);
document.querySelectorAll('input[name="category"], input[name="price"]').forEach((input) => input.addEventListener("change", renderProducts));
document.querySelector("#clear-filters").addEventListener("click", resetFilters);
document.querySelector("#empty-reset").addEventListener("click", resetFilters);
document.querySelector("#active-filters").addEventListener("click", (event) => {
  const category = event.target.closest("[data-remove-category]");
  if (category) {
    const input = document.querySelector(`input[name="category"][value="${category.dataset.removeCategory}"]`);
    input.checked = false;
  }
  if (event.target.closest("[data-remove-price]")) document.querySelector('input[name="price"][value="all"]').checked = true;
  renderProducts();
});
document.querySelector(".category-nav").addEventListener("click", (event) => {
  const link = event.target.closest("[data-nav-category]");
  if (!link) return;
  const category = link.dataset.navCategory;
  document.querySelectorAll('input[name="category"]').forEach((input) => { input.checked = input.value === category; });
  document.querySelectorAll(".category-nav a").forEach((item) => item.classList.toggle("nav-active", item === link));
  renderProducts();
});
grid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-add]");
  if (!button) return;
  const product = products.find((item) => item.id === button.dataset.add);
  const item = cart.get(product.id);
  cart.set(product.id, { product, quantity: (item?.quantity ?? 0) + 1 });
  updateCart();
  showToast(`${product.name} added to your bag`);
});
document.querySelector("#cart-button").addEventListener("click", openCart);
document.querySelector("#close-cart").addEventListener("click", closeCart);
document.querySelector("#close-cart-backdrop").addEventListener("click", closeCart);
document.querySelector("#continue-shopping").addEventListener("click", closeCart);
document.querySelector("#cart-items").addEventListener("click", (event) => {
  const button = event.target.closest("[data-quantity]");
  if (!button) return;
  const item = cart.get(button.dataset.quantity);
  item.quantity += Number(button.dataset.change);
  if (item.quantity <= 0) cart.delete(button.dataset.quantity);
  updateCart();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !document.querySelector("#cart-overlay").hidden) closeCart();
});
document.querySelector("#checkout-button").addEventListener("click", () => showToast("Checkout is coming soon — your bag is saved."));
document.querySelector("#newsletter-form").addEventListener("submit", (event) => {
  event.preventDefault();
  document.querySelector("#newsletter-message").textContent = "You're on the list — keep an eye on your inbox!";
  event.currentTarget.reset();
});

renderProducts();
updateCart();
