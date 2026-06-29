const express = require("express");
const router = express.Router();

const { signupUser, loginUser, getProfile, updateProfile, forgotPassword } = require("../controllers/userController");

// Signup Route
router.post("/signup", signupUser);

// Login Route
router.post("/login", loginUser);

// Forgot Password Route
router.post("/forgot-password", forgotPassword);

// Get Profile Route
router.get("/profile", getProfile);

// Update Profile Route
router.put("/profile", updateProfile);

// Test Route
router.get("/", (req, res) => {
  res.send("User Route Working");
});

module.exports = router;