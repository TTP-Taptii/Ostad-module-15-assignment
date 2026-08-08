const express = require("express");
const router = express.Router();
const verifyAccessToken = require("../middleware/authMiddleware");
const { getDashboard } = require("../controllers/dashboardController");

// @route   GET /api/dashboard (Protected)
router.get("/dashboard", verifyAccessToken, getDashboard);

module.exports = router;
