const Wishlist = require("../models/Wishlist");

// Add Product to Wishlist
const addToWishlist = async (req, res) => {
  try {
    const { productId } = req.body;

    // Check if already exists
    const exists = await Wishlist.findOne({
      user: req.user.id,
      product: productId,
    });

    if (exists) {
      return res.status(400).json({
        message: "Product already in wishlist",
      });
    }

    const wishlistItem = await Wishlist.create({
      user: req.user.id,
      product: productId,
    });

    res.status(201).json({
      message: "Product added to wishlist",
      wishlistItem,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};
// Get Wishlist
const getWishlist = async (req, res) => {
  try {
    const wishlist = await Wishlist.find({
      user: req.user.id,
    }).populate("product");

    res.status(200).json(wishlist);

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};
// Check if Product is in Wishlist
const checkWishlist = async (req, res) => {
  console.log("checkWishlist called");
console.log("User:", req.user);
console.log("Product ID:", req.params.productId);
  try {
    const { productId } = req.params;

    const exists = await Wishlist.findOne({
      user: req.user.id,
      product: productId,
    });

    res.status(200).json({
      wishlisted: !!exists,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

// Remove Product from Wishlist
const removeFromWishlist = async (req, res) => {
  try {
    const { id } = req.params;

    await Wishlist.findOneAndDelete({
      _id: id,
      user: req.user.id,
    });

    res.status(200).json({
      message: "Product removed from wishlist",
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};
module.exports = {
  addToWishlist,
  getWishlist,
  checkWishlist,
  removeFromWishlist,
};