const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
  addToCart,
  getCart,
  updateCartQuantity,
  removeFromCart,
} = require("../controllers/cartController");


// Add Product
router.post("/add", authMiddleware, addToCart);


// Get Cart
router.get("/", authMiddleware, getCart);


// Update Quantity
router.put("/:id", authMiddleware, updateCartQuantity);


// Remove Product
router.delete("/:id", authMiddleware, removeFromCart);


module.exports = router;