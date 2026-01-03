const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");

// @route   POST /api/auth/register
// @desc    Register a new user
// @access  Public
router.post("/register", authController.register);

// @route   POST /api/auth/login
// @desc    Login user
// @access  Public
router.post("/login", authController.login);

// @route   GET /api/auth/check
// @desc    Check authentication status
// @access  Private
router.get("/check", authController.checkAuth);

// @route   GET /api/auth/test
// @desc    Test auth route
// @access  Public
router.get("/test", (req, res) => {
  res.json({
    success: true,
    message: "Auth route is working!",
    endpoints: {
      register: "POST /api/auth/register",
      login: "POST /api/auth/login",
      check: "GET /api/auth/check"
    }
  });
});

module.exports = router;
