require("dotenv").config();

console.log(" Testing Server Models Loading");
console.log("=================================");

console.log("\n Environment Variables:");
console.log(`DB_USER: ${process.env.DB_USER}`);
console.log(`DB_NAME: ${process.env.DB_NAME}`);
console.log(`DB_HOST: ${process.env.DB_HOST}`);

console.log("\n Step 1: Loading database config...");
try {
  const env = process.env.NODE_ENV || "development";
  const config = require("./src/config/database.js")[env];
  console.log(" Config loaded:");
  console.log(`   Database: ${config.database}`);
  console.log(`   Username: ${config.username}`);
  console.log(`   Host: ${config.host}`);
} catch (error) {
  console.log(" Config error:", error.message);
}

console.log("\n Step 2: Loading models from src/models...");
try {
  const db = require("./src/models");
  console.log(" Models index.js loaded");
  
  console.log("\n Models found in db object:");
  Object.keys(db).forEach(key => {
    console.log(`   - ${key}`);
  });
  
  console.log("\n Step 3: Testing database connection...");
  db.sequelize.authenticate()
    .then(() => {
      console.log("✅ Database authentication successful!");
      
      // Get tables
      return db.sequelize.query("SHOW TABLES");
    })
    .then(([tables]) => {
      console.log("\n Tables in database:");
      tables.forEach(table => {
        const tableName = Object.values(table)[0];
        console.log(`   - ${tableName}`);
      });
      
      // Try to sync or find models
      console.log("\n Step 4: Checking model-table mapping...");
      const modelNames = Object.keys(db).filter(k => !['sequelize', 'Sequelize'].includes(k));
      console.log(`Found ${modelNames.length} models in code`);
      
      modelNames.forEach(modelName => {
        console.log(`   - ${modelName}`);
      });
      
      process.exit(0);
    })
    .catch(err => {
      console.error("\n Database error:", err.message);
      if (err.original) {
        console.error("Original error:", err.original.code);
      }
      process.exit(1);
    });
    
} catch (error) {
  console.error("\n Failed to load models!");
  console.error("Error:", error.message);
  console.error("\nFull error:");
  console.error(error);
  process.exit(1);
}
