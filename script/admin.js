const container = $("#productsContainer");
const addBtn = $(".add-btn");
const ordersContainer = $("#ordersContainer");

function renderProducts() {
  Product.loadFromStorage();
  container.html("");

  Product.allProducts.forEach((p) => {
    container.append(`
      <div class="card">
        <img src="${p.imageSrc}">
        <h3>${p.name}</h3>
        <p>${p.type}</p>
        <p>${p.price} EGP</p>
        <button class="delete-btn" data-id="${p.id}">Delete</button>
      </div>
    `);
  });
}

addBtn.on("click", function () {
  let name = prompt("Product name:");
  let price = prompt("Price:");
  let type = prompt("Type:");
  let img = prompt("Image URL:");

  if (!name || !price || !type || !img) {
    alert("All fields are required!");
    return;
  }

  let added = Product.addProduct(name, price, type, img);

  if (!added) {
    alert("Product already exists!");
    return;
  }

  renderProducts();
});

$(document).on("click", ".delete-btn", function () {
  let id = Number($(this).data("id"));
  Product.deleteProduct(id);
  renderProducts();
});

function renderOrders() {
  Order.loadFromStorage();
  ordersContainer.html("");

  Order.allOrders.forEach((order) => {
    let productsHTML = order.items
      .map(
        (item) => `
      <li>
        ${item.product.name} - Quantity: ${item.quantity} - Subtotal: ${
          item.product.price * item.quantity
        } EGP
      </li>
    `,
      )
      .join("");

    ordersContainer.append(`
      <div class="order-card">
        <h3>Order ID: ${order.id}</h3>
        <p><strong>Customer:</strong> ${order.customer.name}</p>
        <p><strong>Email:</strong> ${order.customer.email}</p>
        <p><strong>Phone:</strong> ${order.customer.phone}</p>
        <p><strong>Address:</strong> ${order.customer.address}</p>
        <ul>${productsHTML}</ul>
        <p><strong>Total Price:</strong> ${order.totalPrice} EGP</p>
        <p><strong>Date:</strong> ${order.date}</p>
      </div>
    `);
  });
}

renderProducts();
renderOrders();
