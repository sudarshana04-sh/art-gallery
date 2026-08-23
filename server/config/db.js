require("dotenv").config();

const mongoose = require("mongoose");
const dns = require("dns");

dns.setServers([
  "1.1.1.1",
  "8.8.8.8"
]);

let connectionPromise = null;

const connectDB = async () => {
  // Reuse existing connection
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  // Reuse an ongoing connection attempt
  if (connectionPromise) {
    return connectionPromise;
  }

  connectionPromise = mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
      console.log("✅ MongoDB Connected");
      return mongoose.connection;
    })
    .catch((error) => {
      console.error("❌ MongoDB Connection Failed:", error);
      connectionPromise = null;
      throw error;
    });

  return connectionPromise;
};

module.exports = connectDB;