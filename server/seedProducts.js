require("dotenv").config();

const mongoose = require("mongoose");

const Product = require("./models/Product");
const path = require("path");

console.log("Loading file from:");
console.log(path.resolve(__dirname, "./data/products.js"));

const products = require("./data/products");

const connectDB = require("./config/db");

const seedProducts = async () => {
  try {
    await connectDB();

    // Delete existing products
    await Product.deleteMany();
    console.log(JSON.stringify(products, null, 2));

    // Insert new products
    await Product.insertMany(products);

    console.log("✅ Products Added Successfully");

    process.exit();

  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedProducts();