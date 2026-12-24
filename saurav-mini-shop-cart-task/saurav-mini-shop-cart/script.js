// Product data lives in JavaScript objects. Prices stay numeric for calculations.
const products = [
  { id: "mug-01", name: "Ceramic Daily Mug", category: "Kitchen", description: "A calm start to your morning ritual.", price: 18, emoji: "☕", color: "#eee5d9" },
  { id: "tote-02", name: "Everyday Canvas Tote", category: "Accessories", description: "Room for the little things and more.", price: 24, emoji: "👜", color: "#e8e9df" },
  { id: "lamp-03", name: "Soft Glow Lamp", category: "Home", description: "A warm corner of light for your space.", price: 42, emoji: "💡", color: "#f4e8c9" },
  { id: "bottle-04", name: "Trail Water Bottle", category: "Outdoors", description: "Reusable, reliable, ready to go.", price: 28, emoji: "🧴", color: "#dce9e8" },
  { id: "notebook-05", name: "Pocket Notebook Set", category: "Stationery", description: "Three little places for big ideas.", price: 12, emoji: "📓", color: "#e9e1ed" },
  { id: "speaker-06", name: "Mini Bluetooth Speaker", category: "Tech", description: "Compact sound for everyday listening.", price: 36, emoji: "🔊", color: "#e2e6f0" }
];

const cart = new Map();
const productGrid = document.querySelector("#product-grid");
const cartItems = document.querySelector("#cart-items");
const emptyCart = document.querySelector("#empty-cart");
const cartCount = document.querySelector("#cart-count");
const cartLabel = document.querySelector("#cart-label");
const cartSubtotal = document.querySelector("#cart-subtotal");
const cartTotal = document.querySelector("#cart-total");
const checkoutButton = document.querySelector("#checkout-button");
const modal = document.querySelector("#checkout-modal");
const modalItems = document.querySelector("#modal-items");

const money = amount => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(amount);

function renderProducts() {
  productGrid.replaceChildren();
  products.forEach(product => {
    const card = document.createElement("article");
    card.className = "product-card";

    const art = document.createElement("div");
    art.className = "product-art";
    art.style.setProperty("--art-bg", product.color);
    art.textContent = product.emoji;
    art.setAttribute("aria-hidden", "true");

    const info = document.createElement("div");
    info.className = "product-info";
    const category = document.createElement("div");
    category.className = "product-category";
    category.textContent = product.category;
    const name = document.createElement("h3");
    name.className = "product-name";
    name.textContent = product.name;
    const description = document.createElement("p");
    description.className = "product-description";
    description.textContent = product.description;
    const bottom = document.createElement("div");
    bottom.className = "product-bottom";
    const price = document.createElement("span");
    price.className = "product-price";
    price.textContent = money(product.price);
    const addButton = document.createElement("button");
    addButton.type = "button";
    addButton.className = "add-button";
    addButton.textContent = "Add to bag +";
    addButton.addEventListener("click", () => addToCart(product.id));
    bottom.append(price, addButton);
    info.append(category, name, description, bottom);
    card.append(art, info);
    productGrid.append(card);
  });
}

function addToCart(productId) {
  const product = products.find(item => item.id === productId);
  if (!product) return;
  const existing = cart.get(productId);
  cart.set(productId, { product, quantity: existing ? existing.quantity + 1 : 1 });
  renderCart();
}

function changeQuantity(productId, change) {
  const entry = cart.get(productId);
  if (!entry) return;
  const nextQuantity = entry.quantity + change;
  if (nextQuantity <= 0) cart.delete(productId);
  else cart.set(productId, { ...entry, quantity: nextQuantity });
  renderCart();
}

function removeFromCart(productId) {
  cart.delete(productId);
  renderCart();
}

function getCartTotals() {
  let itemCount = 0;
  let subtotal = 0;
  cart.forEach(({ product, quantity }) => {
    itemCount += quantity;
    subtotal += product.price * quantity;
  });
  return { itemCount, subtotal };
}

function renderCart() {
  cartItems.replaceChildren();
  cart.forEach(({ product, quantity }) => {
    const row = document.createElement("div");
    row.className = "cart-row";

    const art = document.createElement("div");
    art.className = "cart-art";
    art.style.setProperty("--art-bg", product.color);
    art.textContent = product.emoji;
    art.setAttribute("aria-hidden", "true");

    const details = document.createElement("div");
    const name = document.createElement("div");
    name.className = "cart-item-name";
    name.textContent = product.name;
    const linePrice = document.createElement("div");
    linePrice.className = "cart-item-price";
    linePrice.textContent = `${money(product.price)} each`;
    const controls = document.createElement("div");
    controls.className = "quantity-controls";

    const minus = document.createElement("button");
    minus.type = "button";
    minus.textContent = "−";
    minus.setAttribute("aria-label", `Decrease ${product.name} quantity`);
    minus.addEventListener("click", () => changeQuantity(product.id, -1));
    const quantityText = document.createElement("span");
    quantityText.textContent = quantity;
    const plus = document.createElement("button");
    plus.type = "button";
    plus.textContent = "+";
    plus.setAttribute("aria-label", `Increase ${product.name} quantity`);
    plus.addEventListener("click", () => changeQuantity(product.id, 1));
    controls.append(minus, quantityText, plus);
    details.append(name, linePrice, controls);

    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "remove-button";
    remove.textContent = "Remove";
    remove.setAttribute("aria-label", `Remove ${product.name} from cart`);
    remove.addEventListener("click", () => removeFromCart(product.id));

    row.append(art, details, remove);
    cartItems.append(row);
  });

  const { itemCount, subtotal } = getCartTotals();
  cartCount.textContent = itemCount;
  cartLabel.textContent = `${itemCount} ${itemCount === 1 ? "item" : "items"}`;
  cartSubtotal.textContent = money(subtotal);
  cartTotal.textContent = money(subtotal);
  emptyCart.hidden = itemCount > 0;
  checkoutButton.disabled = itemCount === 0;
}

function openCheckoutPreview() {
  if (cart.size === 0) return;
  modalItems.replaceChildren();
  cart.forEach(({ product, quantity }) => {
    const line = document.createElement("div");
    line.className = "modal-item";
    const label = document.createElement("span");
    label.textContent = `${product.name} × ${quantity}`;
    const amount = document.createElement("strong");
    amount.textContent = money(product.price * quantity);
    line.append(label, amount);
    modalItems.append(line);
  });
  document.querySelector("#modal-total").textContent = money(getCartTotals().subtotal);
  modal.hidden = false;
  document.querySelector("#close-modal").focus();
}

function closeCheckoutPreview() {
  modal.hidden = true;
  checkoutButton.focus();
}

document.querySelector("#cart-button").addEventListener("click", () => {
  document.querySelector(".cart-panel").scrollIntoView({ behavior: "smooth", block: "center" });
});
checkoutButton.addEventListener("click", openCheckoutPreview);
document.querySelector("#close-modal").addEventListener("click", closeCheckoutPreview);
document.querySelector("#done-button").addEventListener("click", closeCheckoutPreview);
modal.addEventListener("click", event => {
  if (event.target.matches("[data-close-modal]")) closeCheckoutPreview();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !modal.hidden) closeCheckoutPreview();
});

renderProducts();
renderCart();
