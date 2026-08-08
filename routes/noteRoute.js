const express = require("express");
const router = express.Router();
const verifyAccessToken = require("../middleware/authMiddleware");
const {
  saveNote,
  getNote,
  deleteNote,
} = require("../controllers/noteController");

// All note routes are protected
router.post("/note", verifyAccessToken, saveNote);
router.get("/note", verifyAccessToken, getNote);
router.delete("/note", verifyAccessToken, deleteNote);

module.exports = router;
