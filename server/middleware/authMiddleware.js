const jwt = require("jsonwebtoken");

/* ================= AUTH PROTECT ================= */
const protect = async (req, res, next) => {
  try {
    let token;

    const authHeader = req.headers.authorization;

    // Check Bearer token
    if (authHeader && authHeader.startsWith("Bearer ")) {
      token = authHeader.split(" ")[1];
    }

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized - No token provided",
      });
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (!decoded) {
      return res.status(401).json({
        success: false,
        message: "Invalid token",
      });
    }

    // attach user to request
    req.user = {
      id: decoded.id || decoded._id,
      email: decoded.email,
      role: decoded.role || "user",
    };

    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Token verification failed",
    });
  }
};

/* ================= ROLE BASED ACCESS ================= */
const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !req.user.role) {
      return res.status(403).json({
        success: false,
        message: "Forbidden - No role found",
      });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: "Access denied - insufficient permissions",
      });
    }

    next();
  };
};

module.exports = {
  protect,
  authorize,
};