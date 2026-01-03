console.log("Testing index.js loading directly...\n");
console.log("=====================================\n");

try {
  // Clear require cache to get fresh load
  delete require.cache[require.resolve("./src/models/index.js")];
  
  console.log(" Loading src/models/index.js...");
  const db = require("./src/models/index.js");
  console.log(" Index.js loaded successfully!");
  
  console.log("\n Models found:");
  const modelKeys = Object.keys(db).filter(k => !['sequelize', 'Sequelize'].includes(k));
  console.log(`Count: ${modelKeys.length}`);
  modelKeys.forEach(key => console.log(`  - ${key}`));
  
  console.log("\n Testing database connection...");
  db.sequelize.authenticate()
    .then(() => {
      console.log(" Database connected!");
      
      // Try to sync
      console.log("\n Syncing models...");
      return db.sequelize.sync({ alter: true });
    })
    .then(() => {
      console.log(" Models synced!");
      
      // Show tables
      return db.sequelize.query("SHOW TABLES");
    })
    .then(([tables]) => {
      console.log("\n Database tables:");
      tables.forEach(table => {
        const tableName = Object.values(table)[0];
        console.log(`  - ${tableName}`);
      });
      
      process.exit(0);
    })
    .catch(err => {
      console.error("\n Error:", err.message);
      if (err.original) {
        console.error("Original error:", err.original.code, err.original.sqlMessage);
      }
      process.exit(1);
    });
    
} catch (error) {
  console.error("\n Failed to load index.js!");
  console.error("Error:", error.message);
  console.error("\nStack trace:");
  console.error(error.stack);
  process.exit(1);
}
