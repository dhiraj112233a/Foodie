// FOOD DATA
const foods = [
  { id:1, name:"Margherita Pizza", desc:"Classic pizza with fresh mozzarella & basil", price:12.99,
    img:"https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=400" },
  { id:2, name:"Cheese Burger", desc:"Juicy beef patty with cheddar & lettuce", price:9.49,
    img:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400" },
  { id:3, name:"Sushi Platter", desc:"Assorted fresh sushi rolls with wasabi", price:18.99,
    img:"https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400" },
  { id:4, name:"Pasta Carbonara", desc:"Creamy pasta with bacon and parmesan", price:11.50,
    img:"https://images.unsplash.com/photo-1612874742237-6526221588e3?w=400" },
  { id:5, name:"Chicken Salad", desc:"Fresh greens with grilled chicken breast", price:8.99,
    img:"https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400" },
  { id:6, name:"Chocolate Cake", desc:"Rich chocolate layered dessert", price:6.50,
    img:"https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400" },
  { id:7, name:"French Fries", desc:"Crispy golden fries with sea salt", price:4.99,
    img:"https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400" },
  { id:8, name:"Iced Coffee", desc:"Refreshing cold brew with cream", price:3.99,
    img:"https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400" }
];

let cart = [];

// RENDER MENU
const menuGrid = document.getElementById("menuGrid");
foods.forEach(f => {
  const card = document.createElement("div");
  card.className = "food-card";
  card.innerHTML = `
    <img src="${f.img}" alt="${f.name}">
    <div class="food-info">
      <h3>${f.name}</h3>
      <p class="desc">${f.desc}</p>
      <div class="food-bottom">
        <span class="price">$${f.price.toFixed(2)}</span>
        <button class="add-btn" data-id="${f.id}">
          <i class="fa-solid fa-plus"></i> Add
        </button>
      </div>
    </div>`;
  menuGrid.appendChild(card);
});

// ADD TO CART
menuGrid.addEventListener("click", e => {
  const btn = e.target.closest(".add-btn");
  if (!btn) return;
  const id = +btn.dataset.id;
  const item = cart.find(i => i.id === id);
  if (item) item.qty++;
  else {
    const f = foods.find(x => x.id === id);
    cart.push({ ...f, qty:1 });
  }
  updateCart();
  openCart();
});

// UPDATE CART UI
function updateCart() {
  const cartItems = document.getElementById("cartItems");
  const cartCount = document.getElementById("cartCount");
  const cartTotal = document.getElementById("cartTotal");

  cartItems.innerHTML = "";
  if (cart.length === 0) {
    cartItems.innerHTML = `<p class="empty-msg">Your cart is empty</p>`;
  } else {
    cart.forEach(item => {
      const div = document.createElement("div");
      div.className = "cart-item";
      div.innerHTML = `
        <img src="${item.img}" alt="${item.name}">
        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <div class="p">$${(item.price * item.qty).toFixed(2)}</div>
          <div class="qty-controls">
            <button data-act="dec" data-id="${item.id}">−</button>
            <span>${item.qty}</span>
            <button data-act="inc" data-id="${item.id}">+</button>
          </div>
        </div>
        <button class="remove-btn" data-act="rem" data-id="${item.id}">
          <i class="fa-solid fa-trash"></i>
        </button>`;
      cartItems.appendChild(div);
    });
  }

  const totalQty = cart.reduce((s,i) => s + i.qty, 0);
  const totalPrice = cart.reduce((s,i) => s + i.qty * i.price, 0);
  cartCount.textContent = totalQty;
  cartTotal.textContent = totalPrice.toFixed(2);
}

// CART ITEM CONTROLS
document.getElementById("cartItems").addEventListener("click", e => {
  const btn = e.target.closest("button");
  if (!btn) return;
  const id = +btn.dataset.id;
  const act = btn.dataset.act;
  const item = cart.find(i => i.id === id);
  if (!item) return;

  if (act === "inc") item.qty++;
  if (act === "dec") { item.qty--; if (item.qty <= 0) cart = cart.filter(i => i.id !== id); }
  if (act === "rem") cart = cart.filter(i => i.id !== id);
  updateCart();
});

// SIDEBAR TOGGLES
const cartSidebar = document.getElementById("cartSidebar");
const overlay = document.getElementById("overlay");
function openCart() {
  cartSidebar.classList.add("open");
  overlay.classList.add("show");
}
function closeCart() {
  cartSidebar.classList.remove("open");
  overlay.classList.remove("show");
}
document.getElementById("cartBtn").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);

// CHECKOUT
document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (cart.length === 0) { alert("Your cart is empty!"); return; }
  alert(`Thank you! Your order total is $${cart.reduce((s,i)=>s+i.qty*i.price,0).toFixed(2)}`);
  cart = [];
  updateCart();
  closeCart();
});

// MOBILE MENU
document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("navLinks").classList.toggle("active");
});

updateCart();

