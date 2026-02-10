class Product {
  static allProducts = [];

  constructor(name, price, type, imageSrc, id = null) {
    this.name = name;
    this.price = price;
    this.type = type;
    this.imageSrc = imageSrc;
    this.id = id || Date.now();

    Product.allProducts.push(this);
  }

  static saveToStorage() {
    localStorage.setItem("products", JSON.stringify(Product.allProducts));
  }

  static loadFromStorage() {
    let data = JSON.parse(localStorage.getItem("products")) || [];

    Product.allProducts = data.map(
      (p) => new Product(p.name, p.price, p.type, p.imageSrc, p.id),
    );
  }

  static exists(name, price, type) {
    Product.loadFromStorage();

    return Product.allProducts.some(
      (p) => p.name === name && p.price == price && p.type === type,
    );
  }

  static addProduct(name, price, type, imageSrc) {
    Product.loadFromStorage();

    if (Product.exists(name, price, type)) {
      return false;
    }

    new Product(name, price, type, imageSrc);
    Product.saveToStorage();
    return true;
  }

  static deleteProduct(id) {
    Product.loadFromStorage();

    Product.allProducts = Product.allProducts.filter((p) => p.id != id);

    Product.saveToStorage();
  }
}
