const DailyEntry = require("../models/DailyEntry");

// Get today's entry for a user
const getTodayEntry = async (req, res) => {
  try {
    const { userId } = req.query;

    // Get today's date in YYYY-MM-DD format
    const today = new Date();
    const startOfDay = new Date(today.setHours(0, 0, 0, 0));
    const endOfDay = new Date(today.setHours(23, 59, 59, 999));

    const entry = await DailyEntry.findOne({
      userId,
      date: { $gte: startOfDay, $lte: endOfDay }
    });

    res.status(200).json({
      entry,
    });
  } catch (error) {
    console.error("Get today's entry error:", error);
    res.status(500).json({
      message: "Server Error",
    });
  }
};

// Create or update a daily entry (upsert)
const createEntry = async (req, res) => {
  try {
    const { userId, date, mood, symptoms, waterIntake, sleepHours, exercise, steps, distance, didExercise, didYoga, notes } = req.body;

    // Get today's date in YYYY-MM-DD format
    const today = new Date();
    const startOfDay = new Date(today.setHours(0, 0, 0, 0));
    const endOfDay = new Date(today.setHours(23, 59, 59, 999));

    // Check if entry already exists for today
    const existingEntry = await DailyEntry.findOne({
      userId,
      date: { $gte: startOfDay, $lte: endOfDay }
    });

    let entry;

    if (existingEntry) {
      // Update existing entry
      entry = await DailyEntry.findByIdAndUpdate(
        existingEntry._id,
        { mood, symptoms, waterIntake, sleepHours, exercise, steps, distance, didExercise, didYoga, notes },
        { new: true, runValidators: true }
      );

      res.status(200).json({
        message: "Entry updated successfully",
        entry,
      });
    } else {
      // Create new entry
      entry = await DailyEntry.create({
        userId,
        date: new Date().toISOString(),
        mood,
        symptoms,
        waterIntake,
        sleepHours,
        exercise,
        steps,
        distance,
        didExercise,
        didYoga,
        notes,
      });

      res.status(201).json({
        message: "Entry created successfully",
        entry,
      });
    }
  } catch (error) {
    console.error("Create entry error:", error);
    res.status(500).json({
      message: "Server Error",
    });
  }
};

// Get all entries for a user
const getAllEntries = async (req, res) => {
  try {
    const { userId } = req.query;

    const entries = await DailyEntry.find({ userId }).sort({ date: -1 });

    res.status(200).json({
      entries,
    });
  } catch (error) {
    console.error("Get entries error:", error);
    res.status(500).json({
      message: "Server Error",
    });
  }
};

// Get a single entry by ID
const getEntryById = async (req, res) => {
  try {
    const entry = await DailyEntry.findById(req.params.id);

    if (!entry) {
      return res.status(404).json({
        message: "Entry not found",
      });
    }

    res.status(200).json({
      entry,
    });
  } catch (error) {
    console.error("Get entry error:", error);
    res.status(500).json({
      message: "Server Error",
    });
  }
};

// Update an entry
const updateEntry = async (req, res) => {
  try {
    const { date, mood, symptoms, waterIntake, sleepHours, exercise, steps, distance, didExercise, didYoga, notes } = req.body;

    const entry = await DailyEntry.findByIdAndUpdate(
      req.params.id,
      { date, mood, symptoms, waterIntake, sleepHours, exercise, steps, distance, didExercise, didYoga, notes },
      { new: true, runValidators: true }
    );

    if (!entry) {
      return res.status(404).json({
        message: "Entry not found",
      });
    }

    res.status(200).json({
      message: "Entry updated successfully",
      entry,
    });
  } catch (error) {
    console.error("Update entry error:", error);
    res.status(500).json({
      message: "Server Error",
    });
  }
};

// Delete an entry
const deleteEntry = async (req, res) => {
  try {
    const entry = await DailyEntry.findByIdAndDelete(req.params.id);

    if (!entry) {
      return res.status(404).json({
        message: "Entry not found",
      });
    }

    res.status(200).json({
      message: "Entry deleted successfully",
    });
  } catch (error) {
    console.error("Delete entry error:", error);
    res.status(500).json({
      message: "Server Error",
    });
  }
};

module.exports = {
  getTodayEntry,
  createEntry,
  getAllEntries,
  getEntryById,
  updateEntry,
  deleteEntry,
};
