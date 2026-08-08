const jwt = require("jsonwebtoken");
require("dotenv").config();

// Verifies the Access Token sent in the Authorization header (Bearer token)
const verifyAccessToken = (req, res, next) => {
  const authHeader = req.headers["authorization"];

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      success: false,
      message: "Access token is missing. Please login first.",
    });
  }

  const token = authHeader.split(" ")[1];

  jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, (err, decoded) => {
    if (err) {
      return res.status(403).json({
        success: false,
        message: "Invalid or expired access token.",
      });
    }

    req.user = decoded;
    next();
  });
};

module.exports = verifyAccessToken;
