const mongoose = require("mongoose");

const dailyEntrySchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    date: {
      type: Date,
      required: true,
    },
    mood: {
      type: String,
    },
    symptoms: {
      type: [String],
      default: [],
    },
    waterIntake: {
      type: Number,
      default: 0,
    },
    sleepHours: {
      type: Number,
    },
    exercise: {
      type: String,
    },
    steps: {
      type: Number,
    },
    distance: {
      type: Number,
    },
    didExercise: {
      type: Boolean,
      default: false,
    },
    didYoga: {
      type: Boolean,
      default: false,
    },
    notes: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("DailyEntry", dailyEntrySchema);
