console.log("Checking database configuration...\n");

const env = process.env.NODE_ENV || "development";
console.log(`Environment: ${env}`);

try {
  const configModule = require("./src/config/database.js");
  console.log(" Config module loaded");
  
  const config = configModule[env];
  console.log("\n Configuration:");
  console.log(`  Database: ${config.database}`);
  console.log(`  Username: ${config.username}`);
  console.log(`  Host: ${config.host}`);
  console.log(`  Port: ${config.port}`);
  console.log(`  Dialect: ${config.dialect}`);
  
  // Check if password is correct
  console.log(`  Password: ${config.password ? '***SET***' : 'NOT SET'}`);
  
  // Test connection with these credentials
  const { Sequelize } = require('sequelize');
  const testSequelize = new Sequelize(
    config.database,
    config.username,
    config.password,
    {
      host: config.host,
      port: config.port,
      dialect: config.dialect,
      logging: false
    }
  );
  
  console.log("\n Testing connection with config...");
  testSequelize.authenticate()
    .then(() => {
      console.log(" Connection successful with config!");
      process.exit(0);
    })
    .catch(err => {
      console.error(" Connection failed with config!");
      console.error("Error:", err.message);
      if (err.original) {
        console.error("SQL Error:", err.original.code);
        console.error("SQL Message:", err.original.sqlMessage);
      }
      process.exit(1);
    });
    
} catch (error) {
  console.error(" Config error:", error.message);
  process.exit(1);
}
