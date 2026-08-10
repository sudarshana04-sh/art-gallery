const adminMiddleware = (req, res, next) => {
  try {
    // Check if user is logged in
    if (!req.user) {
      return res.status(401).json({
        message: "Access Denied. Please login.",
      });
    }

    // Check if user is an admin
    if (req.user.role !== "admin") {
      return res.status(403).json({
        message: "Access Denied. Admin only.",
      });
    }

    // User is admin
    next();

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

module.exports = adminMiddleware;