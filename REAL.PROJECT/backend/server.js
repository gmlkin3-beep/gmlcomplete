require("dotenv").config();
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");

const app = express();
const PORT = process.env.PORT || 5000;

// Database connection
let db = null;
let dbConnected = false;

try {
  db = require("./src/models");
  dbConnected = true;
} catch (error) {
  console.log("??  Models not loaded:", error.message);
}

// Middleware
app.use(cors());
app.use(helmet());
app.use(express.json());
app.use(morgan("dev"));

// ======================
// Routes
// ======================
const authRoutes = require("./src/routes/auth");
const productRoutes = require("./src/routes/products");
const orderRoutes = require("./src/routes/orders");

// Debug info about imported routers
try {
  console.log('authRoutes type:', typeof authRoutes, 'hasStack:', !!(authRoutes && authRoutes.stack));
  if (authRoutes && authRoutes.stack) console.dir(authRoutes.stack, { depth: 2 });
} catch (e) {
  console.log('Error inspecting authRoutes:', e && e.message);
}

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);

// Debug: list registered routes (helps verify mounted routers)
function listRegisteredRoutes() {
  try {
    const routes = [];
    const stack = (app._router && app._router.stack) ? app._router.stack : [];
    stack.forEach((layer, idx) => {
      try {
        if (layer.route && layer.route.path) {
          const methods = Object.keys(layer.route.methods || {}).join(',').toUpperCase();
          routes.push(`${methods} ${layer.route.path}`);
        } else if (layer.name === 'router' && layer.handle && layer.handle.stack) {
          layer.handle.stack.forEach((l) => {
            if (l.route && l.route.path) {
              const methods = Object.keys(l.route.methods || {}).join(',').toUpperCase();
              routes.push(`${methods} ${l.route.path}`);
            }
          });
        } else {
          // middleware
          routes.push(`MIDDLEWARE ${layer.name || '<anonymous>'} ${layer.regexp ? layer.regexp : ''}`);
        }
      } catch (innerErr) {
        routes.push(`ERROR parsing layer ${idx}: ${innerErr && innerErr.message}`);
      }
    });
    console.log('Registered routes/middleware (raw stack):');
    console.dir(stack, { depth: 2 });
    console.log('Parsed routes/middleware:\n' + routes.join('\n'));
  } catch (err) {
    console.error('Error listing routes:', err && err.message ? err.message : err);
  }
}

// ======================
// API Routes
// ======================

app.get("/api/health", (req, res) => {
  res.json({
    status: "OK",
    message: "Supermarket API is running!",
    timestamp: new Date().toISOString(),
    database: dbConnected ? "connected" : "not connected",
    version: "1.0.0"
  });
});

app.get("/api/test-db", async (req, res) => {
  if (!dbConnected || !db) {
    return res.status(500).json({
      success: false,
      message: "Database not connected",
      error: "Models not loaded"
    });
  }

  try {
    await db.sequelize.authenticate();
    const modelNames = Object.keys(db).filter(key => key !== "sequelize" && key !== "Sequelize");

    res.json({
      success: true,
      message: "Database is connected and working",
      models: modelNames,
      modelCount: modelNames.length,
      database: process.env.DB_NAME || "supermarket_db"
    });
  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
});

app.get("/api/models", (req, res) => {
  if (!dbConnected || !db) {
    return res.json({
      success: false,
      message: "Models not loaded",
      models: []
    });
  }

  const modelNames = Object.keys(db).filter(key => key !== "sequelize" && key !== "Sequelize");
  
  res.json({
    success: true,
    message: "Database models loaded",
    models: modelNames,
    count: modelNames.length
  });
});

app.get("/api", (req, res) => {
  res.json({
    message: "Welcome to Supermarket API",
    version: "1.0.0",
    endpoints: {
      health: "/api/health",
      testDb: "/api/test-db",
      models: "/api/models",
      auth: {
        register: "POST /api/auth/register",
        login: "POST /api/auth/login"
      },
      products: {
        all: "GET /api/products",
        featured: "GET /api/products/featured",
        single: "GET /api/products/:id"
      },
      orders: {
        create: "POST /api/orders",
        userOrders: "GET /api/orders/user/:userId",
        all: "GET /api/orders",
        stats: "GET /api/orders/stats/dashboard"
      }
    }
  });
});

// ======================
// Start Server
// ======================

const startServer = async () => {
  console.log("?? Starting Supermarket Backend Server...");

  if (dbConnected && db) {
    try {
      // Test database connection
      await db.sequelize.authenticate();
      console.log("? Database connection established successfully.");

      // Sync database (development only)
      if (process.env.NODE_ENV === "development") {
        await db.sequelize.sync({ alter: true });
        console.log("? Database tables synced");

        const modelNames = Object.keys(db).filter(key => key !== "sequelize" && key !== "Sequelize");
        console.log("?? Models loaded: " + modelNames.join(", "));
      }
    } catch (error) {
      console.error("? Database connection failed:", error.message);
      console.log("??  Starting server without database...");
    }
  } else {
    console.log("??  Starting server without database models...");
  }

  // Debug: print registered routes before starting
  listRegisteredRoutes();

  // Start server
  app.listen(PORT, () => {
    console.log("");
    console.log("?? Port: " + PORT);
    console.log("?? Environment: " + (process.env.NODE_ENV || "development"));
    console.log("???  Database: " + (dbConnected ? "Connected" : "Not connected"));
    console.log("?? API: http://localhost:" + PORT + "/api");
    console.log("??  Health: http://localhost:" + PORT + "/api/health");
    console.log("?? Test DB: http://localhost:" + PORT + "/api/test-db");
    console.log("?? Models: http://localhost:" + PORT + "/api/models");
    console.log("?? Auth: http://localhost:" + PORT + "/api/auth");
    console.log("==========================================");
  });
};

startServer();


