const express = require("express");
const router = express.Router();

const {
  getAllProducts,
  getProductsByCategory,
  createProduct,
  updateProduct,
  deleteProduct,
} = require("../controllers/productController");

const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");


// ==========================
// Public Routes
// ==========================

// Get all products
router.get("/", getAllProducts);

// Get products by category
router.get("/category/:category", getProductsByCategory);


// ==========================
// Admin Routes
// ==========================

// Create Product
router.post(
  "/",
  authMiddleware,
  adminMiddleware,
  createProduct
);

// Update Product
router.put(
  "/:id",
  authMiddleware,
  adminMiddleware,
  updateProduct
);

// Delete Product
router.delete(
  "/:id",
  authMiddleware,
  adminMiddleware,
  deleteProduct
);


module.exports = router;