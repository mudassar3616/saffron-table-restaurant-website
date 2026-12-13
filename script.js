const menu = [
  { name: "Chicken Tikka Bites", cat: "starters", price: 650, desc: "Smoky grilled chicken with mint sauce." },
  { name: "Crispy Samosa Plate", cat: "starters", price: 400, desc: "Golden samosas with tamarind chutney." },
  { name: "Garden Salad", cat: "starters", price: 550, desc: "Fresh vegetables with lemon dressing." },
  { name: "Chicken Karahi", cat: "mains", price: 1800, desc: "Wok-cooked chicken with tomatoes and ginger." },
  { name: "Beef Biryani", cat: "mains", price: 950, desc: "Layered rice with tender beef and raita." },
  { name: "Grilled Fish", cat: "mains", price: 1600, desc: "Herb-marinated fish with garlic butter." },
  { name: "Vegetable Pasta", cat: "mains", price: 1100, desc: "Creamy pasta with seasonal vegetables." },
  { name: "Gulab Jamun", cat: "desserts", price: 350, desc: "Warm sweet dumplings with syrup." },
  { name: "Chocolate Brownie", cat: "desserts", price: 500, desc: "Fudgy brownie with vanilla ice cream." },
  { name: "Mint Lemonade", cat: "drinks", price: 300, desc: "Cool mint and lemon refresher." },
  { name: "Sweet Lassi", cat: "drinks", price: 350, desc: "Creamy yogurt drink." },
  { name: "Cold Coffee", cat: "drinks", price: 600, desc: "Blended iced coffee with cream." }
];

const grid = document.getElementById("menuGrid");
const search = document.getElementById("search");
let activeFilter = "all";
let cart = [];

function renderMenu() {
  const q = search.value.toLowerCase();
  grid.innerHTML = "";
  menu
    .filter(item => (activeFilter === "all" || item.cat === activeFilter) && item.name.toLowerCase().includes(q))
    .forEach(item => {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `<span class="cat">${item.cat}</span><h3>${item.name}</h3><p>${item.desc}</p><p class="price">Rs ${item.price.toLocaleString()}</p>`;
      const btn = document.createElement("button");
      btn.textContent = "Add to Order";
      btn.addEventListener("click", () => { cart.push(item); renderCart(); });
      card.appendChild(btn);
      grid.appendChild(card);
    });
  if (!grid.children.length) grid.innerHTML = "<p>No dishes found.</p>";
}

function renderCart() {
  const list = document.getElementById("cartList");
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  document.getElementById("cartEmpty").style.display = cart.length ? "none" : "block";
  list.innerHTML = cart.map(item => `<li><span>${item.name}</span><span>Rs ${item.price.toLocaleString()}</span></li>`).join("");
  document.getElementById("cartTotal").textContent = "Rs " + total.toLocaleString();
}

document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeFilter = btn.dataset.filter;
    renderMenu();
  });
});
search.addEventListener("input", renderMenu);
document.getElementById("clearCart").addEventListener("click", () => { cart = []; renderCart(); });

document.getElementById("reserveForm").addEventListener("submit", e => {
  e.preventDefault();
  const form = e.target;
  const msg = document.getElementById("formMsg");
  const name = form.name.value.trim();
  const phone = form.phone.value.replace(/[\s-]/g, "");
  if (name.length < 3) { msg.textContent = "Please enter your full name."; msg.style.color = "#b00020"; return; }
  if (!/^03\d{9}$/.test(phone)) { msg.textContent = "Please enter a valid Pakistani mobile number (03XX-XXXXXXX)."; msg.style.color = "#b00020"; return; }
  if (!form.date.value) { msg.textContent = "Please choose a date."; msg.style.color = "#b00020"; return; }
  msg.textContent = `Thanks ${name}! Table for ${form.guests.value} guests reserved for ${form.date.value} (sample booking).`;
  msg.style.color = "#1b7a2e";
  form.reset();
});

document.querySelectorAll(".faq-q").forEach(q => {
  q.addEventListener("click", () => q.parentElement.classList.toggle("open"));
});

renderMenu();
renderCart();
