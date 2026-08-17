const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
  try {
    const authHeader = req.header("Authorization");

    // No Authorization header
    if (!authHeader) {
      return res.status(401).json({
        message: "Unauthorized",
      });
    }

    // Check Bearer token format
    if (!authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        message: "Unauthorized",
      });
    }

    // Remove "Bearer "
    const token = authHeader.substring(7);

    // Verify JWT
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    // Store decoded user information
    req.user = decoded;

    // Continue to the next middleware/controller
    next();

  } catch (error) {
    console.error(error);

    // Invalid or expired token
    return res.status(401).json({
      message: "Unauthorized",
    });
  }
};

module.exports = authMiddleware;