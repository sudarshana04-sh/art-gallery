const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");
const express = require("express");
const router = express.Router();

const {
  registerUser,
  loginUser,
} = require("../controllers/authController");
router.get(
  "/admin-test",
  authMiddleware,
  adminMiddleware,
  (req, res) => {
    res.status(200).json({
      message: "Admin access successful!",
      user: req.user,
    });
  }
);

// Register User
router.post("/register", registerUser);

// Login User
router.post("/login", loginUser);

module.exports = router;