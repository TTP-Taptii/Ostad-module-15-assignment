require("dotenv").config();
const { redisClient } = require("../config/redisClient");

const NOTE_EXPIRY_SECONDS = parseInt(process.env.NOTE_EXPIRY_SECONDS) || 600;

// Helper to build a per-user Redis key so each logged-in user has their own note
const getNoteKey = (req) => `note:${req.user.username}`;

// @route   POST /api/note
// @desc    Save a note in Redis with a 10 minute (600s) expiration
const saveNote = async (req, res) => {
  try {
    const { note } = req.body;

    if (!note || typeof note !== "string" || note.trim() === "") {
      return res.status(400).json({
        success: false,
        message: "Note text is required.",
      });
    }

    const key = getNoteKey(req);

    // Set the note with an expiration time (EX in seconds)
    await redisClient.set(key, note, { EX: NOTE_EXPIRY_SECONDS });

    return res.status(201).json({
      success: true,
      message: `Note saved successfully. It will expire in ${NOTE_EXPIRY_SECONDS} seconds.`,
    });
  } catch (error) {
    console.error("Error saving note:", error);
    return res.status(500).json({
      success: false,
      message: "Something went wrong while saving the note.",
    });
  }
};

// @route   GET /api/note
// @desc    Retrieve the saved note from Redis
const getNote = async (req, res) => {
  try {
    const key = getNoteKey(req);
    const note = await redisClient.get(key);

    if (!note) {
      return res.status(404).json({
        success: false,
        message: "No note found. It may have expired or was never saved.",
      });
    }

    return res.status(200).json({
      success: true,
      note,
    });
  } catch (error) {
    console.error("Error fetching note:", error);
    return res.status(500).json({
      success: false,
      message: "Something went wrong while fetching the note.",
    });
  }
};

// @route   DELETE /api/note
// @desc    Delete the saved note from Redis
const deleteNote = async (req, res) => {
  try {
    const key = getNoteKey(req);
    const result = await redisClient.del(key);

    if (result === 0) {
      return res.status(404).json({
        success: false,
        message: "No note found to delete. It may have already expired.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Note deleted successfully.",
    });
  } catch (error) {
    console.error("Error deleting note:", error);
    return res.status(500).json({
      success: false,
      message: "Something went wrong while deleting the note.",
    });
  }
};

module.exports = { saveNote, getNote, deleteNote };
