const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const db = require("../models");

// Debug: Check if models are loaded
console.log("Auth Controller: db models available?", Object.keys(db));
console.log("Auth Controller: db.User exists?", db.User);

const authController = {
  // Register new user
  register: async (req, res) => {
    try {
      const { username, email, password } = req.body;
      
      // Check if user exists
      const existingUser = await db.User.findOne({ where: { email } });
      if (existingUser) {
        return res.status(400).json({
          success: false,
          message: "User already exists"
        });
      }
      
      // Hash password
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);
      
      // Create user
      const user = await db.User.create({
        username,
        email,
        password: hashedPassword
      });
      
      // Create token
      const token = jwt.sign(
        { id: user.id, email: user.email },
        process.env.JWT_SECRET || "your-secret-key",
        { expiresIn: "7d" }
      );
      
      res.status(201).json({
        success: true,
        message: "User registered successfully",
        data: {
          user: {
            id: user.id,
            username: user.username,
            email: user.email
          },
          token
        }
      });
    } catch (error) {
      console.error("Registration error:", error);
      res.status(500).json({
        success: false,
        message: "Server error during registration"
      });
    }
  },
  
  // Login user
  login: async (req, res) => {
    try {
      const { email, password } = req.body;
      
      // Find user
      const user = await db.User.findOne({ where: { email } });
      if (!user) {
        return res.status(400).json({
          success: false,
          message: "Invalid credentials"
        });
      }
      
      // Check password
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return res.status(400).json({
          success: false,
          message: "Invalid credentials"
        });
      }
      
      // Create token
      const token = jwt.sign(
        { id: user.id, email: user.email },
        process.env.JWT_SECRET || "your-secret-key",
        { expiresIn: "7d" }
      );
      
      res.json({
        success: true,
        message: "Login successful",
        data: {
          user: {
            id: user.id,
            username: user.username,
            email: user.email
          },
          token
        }
      });
    } catch (error) {
      console.error("Login error:", error);
      res.status(500).json({
        success: false,
        message: "Server error during login"
      });
    }
  },
  
  // Check auth status
  checkAuth: async (req, res) => {
    try {
      const token = req.headers.authorization?.split(" ")[1];
      
      if (!token) {
        return res.status(401).json({
          success: false,
          message: "No token provided"
        });
      }
      
      const decoded = jwt.verify(token, process.env.JWT_SECRET || "your-secret-key");
      const user = await db.User.findByPk(decoded.id, {
        attributes: { exclude: ["password"] }
      });
      
      if (!user) {
        return res.status(401).json({
          success: false,
          message: "User not found"
        });
      }
      
      res.json({
        success: true,
        message: "User is authenticated",
        data: { user }
      });
    } catch (error) {
      res.status(401).json({
        success: false,
        message: "Invalid or expired token"
      });
    }
  }
};

module.exports = authController;

