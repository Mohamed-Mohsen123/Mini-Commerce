class Customer {
  static allCustomers = [];

  constructor(email, name, phone, address) {
    this.email = email;
    this.name = name;
    this.phone = phone;
    this.address = address;

    Customer.allCustomers.push(this);
  }

  static saveToStorage() {
    localStorage.setItem("customers", JSON.stringify(Customer.allCustomers));
  }

  static loadFromStorage() {
    let data = JSON.parse(localStorage.getItem("customers")) || [];
    Customer.allCustomers = data.map(
      (c) => new Customer(c.email, c.name, c.phone, c.address),
    );
  }

  static emailExists(email) {
    Customer.loadFromStorage();
    return Customer.allCustomers.some((c) => c.email === email);
  }

  static addCustomer(email, name, phone, address) {
    Customer.loadFromStorage();

    if (Customer.allCustomers.some((c) => c.email === email)) {
      return false;
    }

    new Customer(email, name, phone, address);
    Customer.saveToStorage();
    return true;
  }
}
