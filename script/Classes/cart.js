class Cart {
  static items = [];
  static currentUser = null;

  static load() {
    const email = localStorage.getItem("currentUser");
    if (!email) return;

    Cart.currentUser = email;
    const data = JSON.parse(localStorage.getItem(`cart_${email}`)) || [];
    Cart.items = data.map((item) => ({
      ...item,
      product: new Product(
        item.product.name,
        item.product.price,
        item.product.type,
        item.product.imageSrc,
        item.product.id,
      ),
    }));
  }

  static save() {
    if (Cart.currentUser) {
      localStorage.setItem(
        `cart_${Cart.currentUser}`,
        JSON.stringify(Cart.items),
      );
    }
  }

  static add(product, quantity) {
    const existingItem = Cart.items.find(
      (item) => item.product.id === product.id,
    );

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      Cart.items.push({ product, quantity });
    }

    Cart.save();
  }

  static count() {
    return Cart.items.reduce((total, item) => total + item.quantity, 0);
  }

  static totalPrice() {
    return Cart.items.reduce(
      (total, item) => total + item.product.price * item.quantity,
      0,
    );
  }

  static clear() {
    Cart.items = [];
    Cart.save();
  }
}
