// Product List
let products = [
  { name: "Classic Black Tee", price: 20, image: "https://via.placeholder.com/200x200?text=Black+Tee" },
  { name: "Purple Glow Tee", price: 25, image: "https://via.placeholder.com/200x200?text=Purple+Tee" }
];

let cart = [];
let loggedIn = false;
let isAdmin = false;

// Render Products
function renderProducts() {
  const grid = document.getElementById("product-grid");
  grid.innerHTML = "";
  products.forEach((p, i) => {
    grid.innerHTML += `
      <div class="product">
        <img src="${p.image}" alt="${p.name}">
        <h3>${p.name}</h3>
        <p>$${p.price}</p>
        <label>Size:</label>
        <select id="size-${i}">
          <option value="S">S</option>
          <option value="M">M</option>
          <option value="L">L</option>
          <option value="XL">XL</option>
        </select>
        <button class="add-btn" onclick="addToCart(${i})">Add to Cart</button>
      </div>
    `;
  });
}
renderProducts();

// Cart Functions
function addToCart(i) {
  let size = document.getElementById(`size-${i}`).value;
  cart.push({ ...products[i], size });
  updateCart();
}

function updateCart() {
  document.getElementById("cart-count").textContent = cart.length;
  let list = document.getElementById("cart-items");
  list.innerHTML = "";
  let total = 0;
  cart.forEach(item => {
    list.innerHTML += `<li>${item.name} (Size: ${item.size}) - $${item.price}</li>`;
    total += item.price;
  });
  document.getElementById("cart-total").textContent = total;
}

// Checkout
function checkout() {
  let payment = document.getElementById("payment").value;
  alert(`Proceeding to checkout via ${payment}.`);
  cart = [];
  updateCart();
  toggleCart();
}

// Toggle Modals
function toggleCart() {
  document.getElementById("cartModal").style.display =
    document.getElementById("cartModal").style.display === "flex" ? "none" : "flex";
}

function toggleLogin() {
  document.getElementById("loginModal").style.display =
    document.getElementById("loginModal").style.display === "flex" ? "none" : "flex";
}

function toggleAdminPanel() {
  document.getElementById("adminPanel").style.display =
    document.getElementById("adminPanel").style.display === "flex" ? "none" : "flex";
}

// Login (basic demo)
function login() {
  let user = document.getElementById("username").value;
  let pass = document.getElementById("password").value;

  if (user === "admin" && pass === "admin123") {
    isAdmin = true;
    alert("Admin logged in. You can now add products.");
    toggleLogin();
    toggleAdminPanel();
  } else {
    loggedIn = true;
    alert("Customer logged in!");
    toggleLogin();
  }
}

// Admin: Add Product
function addProduct() {
  let name = document.getElementById("newName").value;
  let price = parseFloat(document.getElementById("newPrice").value);
  let image = document.getElementById("newImage").value;

  if (name && price && image) {
    products.push({ name, price, image });
    renderProducts();
    alert("Product added!");
    toggleAdminPanel();
  } else {
    alert("Please fill all fields.");
  }
}
