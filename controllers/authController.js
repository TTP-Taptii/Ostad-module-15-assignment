require("dotenv").config();
const {
  generateAccessToken,
  generateRefreshToken,
} = require("../utils/generateTokens");

// Hardcoded user (no database/MongoDB used, as per assignment instructions)
const HARDCODED_USER = {
  id: 1,
  username: process.env.STUDENT_USERNAME || "student",
  password: process.env.STUDENT_PASSWORD || "123456",
};

// @route   POST /api/login
// @desc    Verify hardcoded credentials, issue Access + Refresh tokens
const login = (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({
      success: false,
      message: "Username and password are required.",
    });
  }

  if (
    username !== HARDCODED_USER.username ||
    password !== HARDCODED_USER.password
  ) {
    return res.status(401).json({
      success: false,
      message: "Invalid username or password.",
    });
  }

  const payload = { id: HARDCODED_USER.id, username: HARDCODED_USER.username };

  const accessToken = generateAccessToken(payload);
  const refreshToken = generateRefreshToken(payload);

  // Store Refresh Token in an HTTP Only Cookie
  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
  });

  return res.status(200).json({
    success: true,
    message: "Login successful.",
    accessToken,
  });
};

// @route   POST /api/logout
// @desc    Clear the Refresh Token cookie
const logout = (req, res) => {
  res.clearCookie("refreshToken", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
  });

  return res.status(200).json({
    success: true,
    message: "Logout successful. Refresh token cleared.",
  });
};

module.exports = { login, logout };
