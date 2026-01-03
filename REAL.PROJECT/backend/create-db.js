const mysql = require("mysql2/promise");
require("dotenv").config();

async function createDatabase() {
  console.log("🔍 Creating database...");
  
  // First connect without specifying database
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    port: 3306
  });

  try {
    console.log("✅ Connected to MySQL server!");
    
    // Create database
    await connection.query(`CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME}\``);
    console.log(`✅ Database '${process.env.DB_NAME}' created successfully!`);
    
    // Show all databases
    const [databases] = await connection.query("SHOW DATABASES");
    console.log("\n📊 All databases on server:");
    databases.forEach(db => console.log("  - " + db.Database));
    
    await connection.end();
    return true;
  } catch (error) {
    console.error("❌ Error creating database:", error.message);
    return false;
  }
}

createDatabase();
