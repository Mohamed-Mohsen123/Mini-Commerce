# Mini Commerce

## Project Overview

Mini Commerce is a simple e-commerce web application that allows users to register, log in, browse products, add products to their cart, and place orders. The application also includes an admin panel for managing products and viewing customer orders.

---

## Features

### User Features

- **User Registration**: Users can create an account by providing their email, name, phone number, and address.
- **User Login**: Registered users can log in using their email.
- **Product Browsing**: Users can browse available products in the market.
- **Add to Cart**: Users can add products to their cart and specify quantities.
- **Cart Management**: Users can view their cart, update quantities, remove items, and clear the cart.
- **Checkout**: Users can place an order, which will be saved and displayed in the admin panel.

### Admin Features

- **Product Management**: Admins can add, delete, and view products.
- **Order Management**: Admins can view all orders placed by users, including customer details and order summaries.

---

## Project Structure

```
Mini Commerce/
├── admin.html
├── cart.html
├── index.html
├── market.html
├── Register.html
├── images/
├── script/
│   ├── admin.js
│   ├── cart.js
│   ├── login.js
│   ├── market.js
│   ├── register.js
│   ├── Classes/
│   │   ├── cart.js
│   │   ├── Customer.js
│   │   ├── order.js
│   │   ├── product.js
├── styles/
│   ├── admin.css
│   ├── animation.css
│   ├── cart.css
│   ├── login.css
│   ├── market.css
│   ├── register.css
```

---

## File Descriptions

### HTML Files

- **index.html**: Login page for users.
- **Register.html**: Registration page for new users.
- **market.html**: Market page where users can browse and add products to their cart.
- **cart.html**: Cart page where users can view and manage their cart.
- **admin.html**: Admin panel for managing products and viewing orders.

### JavaScript Files

- **script/admin.js**: Handles product and order management in the admin panel.
- **script/cart.js**: Manages cart functionality, including rendering the cart, updating quantities, and handling checkout.
- **script/login.js**: Handles user login functionality.
- **script/market.js**: Manages product rendering and cart interactions on the market page.
- **script/register.js**: Handles user registration functionality.

#### Classes

- **script/Classes/cart.js**: Manages cart data for each user, including adding, removing, and clearing items.
- **script/Classes/Customer.js**: Manages customer data, including registration and storage.
- **script/Classes/order.js**: Manages order data, including saving and retrieving orders.
- **script/Classes/product.js**: Manages product data, including adding, deleting, and retrieving products.

### CSS Files

- **styles/admin.css**: Styles for the admin panel.
- **styles/animation.css**: Background animations for the application.
- **styles/cart.css**: Styles for the cart page.
- **styles/login.css**: Styles for the login page.
- **styles/market.css**: Styles for the market page.
- **styles/register.css**: Styles for the registration page.

---

## How to Run the Project

1. Clone the repository to your local machine.
2. Open the project folder in your code editor.
3. Open the `index.html` file in your browser to start the application.

---

## How to Use

### For Users

1. Open the `index.html` file in your browser.
2. **Sign In**: Enter your email to log in if you already have an account.
3. **Register**: If you don't have an account, click on the "Register" link to create a new account.
4. After logging in, you will be redirected to the market page where you can browse products and add them to your cart.
5. Go to the cart page to view your selected items, update quantities, or place an order.

### For Admins

1. Open the `admin.html` file in your browser.
2. Use the "Add Product" button to add new products to the market.
3. View all orders placed by users in the orders section.

---

## Technologies Used

- **HTML**: For structuring the web pages.
- **CSS**: For styling the application.
- **JavaScript**: For implementing the application logic.
- **LocalStorage**: For storing user, product, cart, and order data.
- **jQuery**: For DOM manipulation and event handling.

---

## Future Improvements

1. Add user authentication and password management.
2. Implement a backend server for storing data securely.
3. Add product categories and search functionality.
4. Enhance the UI/UX with more animations and responsive design.
5. Add order status tracking for users.
6. Implement a logout feature to clear the current user session.

---

## Author

This project was developed by [Your Name].
