const express = require("express");
const router = express.Router();

// Simple test endpoint - no database dependencies
router.get("/test", (req, res) => {
    res.json({ 
        success: true, 
        message: "Auth test endpoint works!",
        timestamp: new Date().toISOString()
    });
});

// Simple register endpoint
router.post("/register", (req, res) => {
    console.log("Register endpoint hit:", req.body);
    res.json({ 
        success: true, 
        message: "Registration endpoint works",
        receivedData: req.body,
        timestamp: new Date().toISOString()
    });
});

module.exports = router;
