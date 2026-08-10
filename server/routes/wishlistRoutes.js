const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
  addToWishlist,
  getWishlist,
  checkWishlist,
  removeFromWishlist,
} = require("../controllers/wishlistController");

// Add Product
router.post("/add", authMiddleware, addToWishlist);

// Get Wishlist
router.get("/", authMiddleware, getWishlist);
// Check Wishlist
router.get("/check/:productId", authMiddleware, checkWishlist);

// Remove Product
router.delete("/:id", authMiddleware, removeFromWishlist);

module.exports = router;