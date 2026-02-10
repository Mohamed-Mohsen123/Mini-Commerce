Cart.load();

const cartItemsContainer = document.getElementById("cartItems");
const totalPriceElement = document.getElementById("totalPrice");
const clearCartButton = document.getElementById("clearCartButton");
const backButton = document.getElementById("backButton");
const checkoutButton = document.getElementById("checkoutButton");

function renderCart() {
  cartItemsContainer.innerHTML = "";

  Cart.items.forEach((item, index) => {
    cartItemsContainer.innerHTML += `
      <div class="cart-item">
        <img src="${item.product.imageSrc}" />
        <h3>${item.product.name}</h3>
        <p>${item.product.type}</p>
        <p>${item.product.price} EGP</p>
        <div class="quantity-control">
          <button class="decrease-btn" data-index="${index}">-</button>
          <span>${item.quantity}</span>
          <button class="increase-btn" data-index="${index}">+</button>
        </div>
        <p>Subtotal: ${item.product.price * item.quantity} EGP</p>
        <button class="remove-btn" data-index="${index}">Remove</button>
      </div>
    `;
  });

  totalPriceElement.innerText = Cart.totalPrice();

  // Add event listeners for buttons
  document.querySelectorAll(".decrease-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const index = e.target.getAttribute("data-index");
      decreaseQuantity(index);
    });
  });

  document.querySelectorAll(".increase-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const index = e.target.getAttribute("data-index");
      increaseQuantity(index);
    });
  });

  document.querySelectorAll(".remove-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const index = e.target.getAttribute("data-index");
      removeItem(index);
    });
  });
}

function clearCart() {
  if (confirm("Are you sure you want to clear the cart?")) {
    Cart.clear();
    renderCart();
  }
}

function decreaseQuantity(index) {
  if (Cart.items[index].quantity > 1) {
    Cart.items[index].quantity--;
    Cart.save();
    renderCart();
  } else {
    alert(
      "Quantity cannot be less than 1. Use the remove button to delete the item.",
    );
  }
}

function increaseQuantity(index) {
  Cart.items[index].quantity++;
  Cart.save();
  renderCart();
}

function removeItem(index) {
  if (confirm("Are you sure you want to remove this item?")) {
    Cart.items.splice(index, 1);
    Cart.save();
    renderCart();
  }
}

function goBack() {
  window.location.href = "market.html";
}

function checkout() {
  if (Cart.items.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  const email = localStorage.getItem("currentUser");
  if (!email) {
    alert("You need to log in to complete your order.");
    return;
  }

  const customer = Customer.allCustomers.find((c) => c.email === email);
  const totalPrice = Cart.totalPrice();

  // Add order
  Order.addOrder(customer, Cart.items, totalPrice);

  // Clear cart after checkout
  Cart.clear();
  renderCart();

  alert("Order placed successfully!");
}

// Add event listeners for buttons
clearCartButton.addEventListener("click", clearCart);
backButton.addEventListener("click", goBack);
checkoutButton.addEventListener("click", checkout);

renderCart();
