const express = require("express");
const router = express.Router();
const { login, logout } = require("../controllers/authController");

// @route   POST /api/login
router.post("/login", login);

// @route   POST /api/logout
router.post("/logout", logout);

module.exports = router;
