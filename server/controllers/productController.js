const Product = require("../models/Product");

// ==========================
// Get All Products
// ==========================
const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find({
      available: true,
    });

    res.status(200).json(products);

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Internal Server Error",
    });
  }
};


// ==========================
// Get Products By Category
// ==========================
const getProductsByCategory = async (req, res) => {
  try {
    const { category } = req.params;

    const products = await Product.find({
      category,
      available: true,
    });

    // No products found in this category
    if (products.length === 0) {
      return res.status(404).json({
        message: "No products found in this category",
      });
    }

    res.status(200).json(products);

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Internal Server Error",
    });
  }
};


// ==========================
// Create Product
// ==========================
const createProduct = async (req, res) => {
  try {
    const {
      name,
      category,
      size,
      price,
      image,
      description,
      available,
    } = req.body;

    // Check required fields
    if (
      !name ||
      !category ||
      !size ||
      !price ||
      !image ||
      !description
    ) {
      return res.status(400).json({
        message: "Please fill all required fields",
      });
    }

    const product = await Product.create({
      name,
      category,
      size,
      price,
      image,
      description,
      available:
        available !== undefined ? available : true,
    });

    res.status(201).json({
      message: "Product created successfully",
      product,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Internal Server Error",
    });
  }
};


// ==========================
// Update Product
// ==========================
const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;

    // Check MongoDB ID format
    if (!/^[0-9a-fA-F]{24}$/.test(id)) {
      return res.status(400).json({
        message: "Invalid product ID",
      });
    }

    const product = await Product.findByIdAndUpdate(
      id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    // Product ID is valid but product doesn't exist
    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.status(200).json({
      message: "Product updated successfully",
      product,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Internal Server Error",
    });
  }
};


// ==========================
// Delete Product
// ==========================
const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    // Check MongoDB ID format
    if (!/^[0-9a-fA-F]{24}$/.test(id)) {
      return res.status(400).json({
        message: "Invalid product ID",
      });
    }

    const product = await Product.findByIdAndDelete(id);

    // Product ID is valid but product doesn't exist
    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.status(200).json({
      message: "Product deleted successfully",
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Internal Server Error",
    });
  }
};


module.exports = {
  getAllProducts,
  getProductsByCategory,
  createProduct,
  updateProduct,
  deleteProduct,
};