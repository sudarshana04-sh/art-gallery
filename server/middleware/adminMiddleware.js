const adminMiddleware = (req, res, next) => {
  try {

    // Check if user is authenticated
    if (!req.user) {
      return res.status(401).json({
        message: "Unauthorized",
      });
    }

    // Check if user is an admin
    if (req.user.role !== "admin") {
      return res.status(403).json({
        message: "Forbidden",
      });
    }

    // User is an admin
    next();

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

module.exports = adminMiddleware;