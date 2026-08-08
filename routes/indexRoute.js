const express = require("express");
const router = express.Router();

// @route   GET /
router.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to User Session API",
  });
});

module.exports = router;
