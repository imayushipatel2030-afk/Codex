const express = require("express");
const router = express.Router();

const {
  registerUser,
  loginUser,
} = require("../controllers/userController");

const isAuthenticated = require("../middleware/auth");

// Register User
router.post("/register", registerUser);

// Login User
router.post("/login", loginUser);

// Protected Route
router.get("/profile", isAuthenticated, (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to your profile",
    user: req.user,
  });
});

module.exports = router;