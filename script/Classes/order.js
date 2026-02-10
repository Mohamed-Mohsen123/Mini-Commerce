class Order {
  static allOrders = [];

  constructor(customer, items, totalPrice) {
    this.customer = customer;
    this.items = items;
    this.totalPrice = totalPrice;
    this.date = new Date().toLocaleString();
    this.id = Date.now();

    Order.allOrders.push(this);
  }

  static saveToStorage() {
    localStorage.setItem("orders", JSON.stringify(Order.allOrders));
  }

  static loadFromStorage() {
    let data = JSON.parse(localStorage.getItem("orders")) || [];
    Order.allOrders = data.map(
      (o) => new Order(o.customer, o.items, o.totalPrice, o.date, o.id),
    );
  }

  static addOrder(customer, items, totalPrice) {
    Order.loadFromStorage();
    const order = new Order(customer, items, totalPrice);
    Order.saveToStorage();
    return order;
  }

  static getAllOrders() {
    Order.loadFromStorage();
    return Order.allOrders;
  }
}
