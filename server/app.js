require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const profileRoutes = require("./routes/profileRoutes");
const wishlistRoutes = require("./routes/wishlistRoutes");
const cartRoutes = require("./routes/cartRoutes");
const productRoutes = require("./routes/productRoutes");

const app = express();

connectDB();

const allowedOrigins = [
  process.env.FRONTEND_URL,
];

app.use(
  cors({
    origin: (origin, callback) => {

      // Allow requests without an Origin header
      // and any localhost port during development.
      if (
        !origin ||
        /^http:\/\/localhost:\d+$/.test(origin)
      ) {
        callback(null, true);
        return;
      }

      // Allow the deployed frontend
      if (allowedOrigins.includes(origin)) {
        callback(null, true);
        return;
      }

      callback(new Error("Not allowed by CORS"));
    },
  })
);

app.use(express.json());


// ==========================
// API ROUTES
// ==========================

app.use("/api/auth", authRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/wishlist", wishlistRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/products", productRoutes);


// ==========================
// ROOT ROUTE
// ==========================

app.get("/", (req, res) => {
  res.send("🎉 Art Gallery Backend is Running!");
});


// ==========================
// 404 - ROUTE NOT FOUND
// ==========================

app.use((req, res) => {
  res.status(404).json({
    message: "Route not found",
  });
});


// ==========================
// GLOBAL ERROR HANDLER
// ==========================

app.use((err, req, res, next) => {
  console.error(err);

  res.status(500).json({
    message: "Internal Server Error",
  });
});


module.exports = app;