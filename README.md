# 🎨 Art Gallery

A full-stack e-commerce website created for **Art Gallery**, a handmade art business offering personalized artwork and creative handmade products.

The website allows customers to explore different collections, create an account, manage their wishlist and cart, and place orders through WhatsApp.

---

## ✨ Features

### 🛍️ Product Collections

- Faceless Portraits
- Personalized Keychains
- Handmade Bookmarks
- Product details including size, price, description and availability

### ❤️ Wishlist

- Add products to wishlist
- Remove products from wishlist
- Wishlist status updates instantly

### 🛒 Shopping Cart

- Add products to cart
- Increase or decrease product quantity
- Remove products from cart
- Automatic total price calculation

### 📱 WhatsApp Ordering

- Customers can send their order enquiries directly through WhatsApp
- Product details are automatically included in the WhatsApp message

### 👤 User Authentication

- User registration
- User login
- Protected account features
- User profile and account management

### 📦 Order Management

- Customers can view their orders
- Order information is stored in the database

### 🛠️ Admin Dashboard

- Admin login
- Product management
- Order management
- Dashboard for managing the store

### 🎨 Responsive Design

- Minimal and artistic user interface
- Responsive layout for different screen sizes
- Custom typography and styling

---

## 🧰 Tech Stack

### Frontend

- React.js
- React Router
- Axios
- React Icons
- CSS

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication

### Development Tools

- Vite
- Git
- GitHub
- Visual Studio Code

---

## 📁 Project Structure

```text
art-gallery/
│
├── client/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── assets/
│       ├── App.jsx
│       └── App.css
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── seedProducts.js
│   └── server.js
│
├── screenshots/
│   ├── screenshot-homepage.png
│   ├── screenshot-shop.png
│   ├── screenshot-portraits.png
│   ├── screenshot-keychains.png
│   ├── screenshot-bookmark.png
│   ├── screenshot-cart.png
│   ├── screenshot-wishlist.png
│   └── screenshot-admindashboard.png
│
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

---

## 📸 Screenshots

### 🏠 Homepage

![Art Gallery Homepage](screenshots/screenshot-homepage.png)

### 🛍️ Collections

![Art Gallery Collections](screenshots/screenshot-shop.png)

### 🎨 Portrait Products

![Art Gallery Portraits](screenshots/screenshot-portraits.png)

### 🎨 Keychain Products

![Art Gallery Keychains](screenshots/screenshot-keychains.png)

### 🎨 Bookmark Products

![Art Gallery Bookmarks](screenshots/screenshot-bookmark.png)

### 🛒 Shopping Cart

![Art Gallery Cart](screenshots/screenshot-cart.png)

### ❤️ Wishlist

![Art Gallery Wishlist](screenshots/screenshot-wishlist.png)

### 🛠️ Admin Dashboard

![Art Gallery Admin Dashboard](screenshots/screenshot-admindashboard.png)

---

## 🚀 Getting Started

Follow these steps to run the project locally.

### 1. Clone the repository

```bash
git clone https://github.com/sudarshana04-sh/art-gallery.git
```

### 2. Navigate to the project

```bash
cd art-gallery
```

### 3. Install dependencies

Install the root dependencies:

```bash
npm install
```

Then install the client dependencies:

```bash
cd client
npm install
```

Then install the server dependencies:

```bash
cd ../server
npm install
```

---

## 🔐 Environment Variables

The backend uses environment variables for sensitive information such as the MongoDB connection string and authentication secret.

Create a `.env` file inside the `server` folder:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Do not share or commit your `.env` file.

---

## ▶️ Running the Application

### Start the Backend

From the `server` folder:

```bash
npm start
```

or use the development command configured in the project.

### Start the Frontend

Open another terminal:

```bash
cd client
npm run dev
```

The frontend will then be available through the local Vite development server.

---

## 🎨 Main Sections

The website includes:

- Home
- Shop
- Faceless Portraits
- Keychains
- Bookmarks
- Wishlist
- Cart
- My Account
- Profile
- Orders
- Admin Dashboard
- About
- Login
- Signup


---

## 👩‍💻 Author

**Sudarshana Sharma**

MCA student and aspiring full-stack web developer.

This project was designed and developed from scratch as a full-stack e-commerce website for a handmade art business.

- GitHub: [@sudarshana04-sh](https://github.com/sudarshana04-sh)