const express = require("express");
const router = express.Router();

const {
  getTodayEntry,
  createEntry,
  getAllEntries,
  getEntryById,
  updateEntry,
  deleteEntry,
} = require("../controllers/entryController");

// Get today's entry for a user
router.get("/today", getTodayEntry);

// Create or update a daily entry
router.post("/", createEntry);

// Get all entries for a user
router.get("/", getAllEntries);

// Get a single entry by ID
router.get("/:id", getEntryById);

// Update an entry
router.put("/:id", updateEntry);

// Delete an entry
router.delete("/:id", deleteEntry);

module.exports = router;
