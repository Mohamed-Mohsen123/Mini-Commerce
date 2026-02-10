function addDefaultProducts() {
  if (Product.allProducts.length === 0) {
    Product.addProduct("Black Shoes", 500, "Shoes", "images/images.jpg");
    Product.addProduct("White Shirt", 300, "Clothing", "images/images.jpg");
    Product.addProduct("Blue Jeans", 400, "Clothing", "images/images.jpg");
  }
}

Product.loadFromStorage();
Cart.load();

const container = document.getElementById("products");
const cartCount = document.getElementById("cartCount");
const welcomeMessage = document.getElementById("welcomeMessage");

function renderProducts() {
  container.innerHTML = "";

  Product.allProducts.forEach((p) => {
    container.innerHTML += `
      <div class="card">
        <img src="${p.imageSrc}" />
        <h3>${p.name}</h3>
        <p>${p.type}</p>
        <p>${p.price} EGP</p>

        <div>
          Q:
          <input type="number" min="1" value="1" id="q${p.id}">
        </div>

        <button class="add-to-cart-btn" data-id="${p.id}">
          Add to cart
        </button>
      </div>
    `;
  });

  updateCartCount();
}

function addToCart(id) {
  let product = Product.allProducts.find((p) => p.id == id);
  let q = Number(document.getElementById("q" + id).value);

  if (q > 0) {
    Cart.add(product, q);
    updateCartCount();
  } else {
    alert("Please enter a valid quantity!");
  }
}

function updateCartCount() {
  cartCount.innerText = Cart.count();
}

function goCart() {
  window.location.href = "cart.html";
}

// Display welcome message
function displayWelcomeMessage() {
  Customer.loadFromStorage();
  const email = localStorage.getItem("currentUser");
  if (email) {
    const customer = Customer.allCustomers.find((c) => c.email === email);
    if (customer) {
      welcomeMessage.innerText = `Hello, ${customer.name}!`;
    }
  } else {
    welcomeMessage.innerText = "Hello, Guest!";
  }
}

function setupAddToCartButtons() {
  document.querySelectorAll(".add-to-cart-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const id = e.target.getAttribute("data-id");
      addToCart(id);
    });
  });
}

function init() {
  Product.loadFromStorage();
  addDefaultProducts();
  renderProducts();
  displayWelcomeMessage();
  setupAddToCartButtons();
}

init();
