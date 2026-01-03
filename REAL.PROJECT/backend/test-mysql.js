const { Sequelize } = require("sequelize");
require("dotenv").config();

async function testConnection() {
  console.log("🔍 Testing MySQL connection...");
  console.log("Host:", process.env.DB_HOST);
  console.log("Database:", process.env.DB_NAME);
  console.log("Username:", process.env.DB_USER);
  
  const sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
      host: process.env.DB_HOST,
      dialect: "mysql",
      logging: false,
      port: 3306
    }
  );

  try {
    await sequelize.authenticate();
    console.log("✅ MySQL connection successful!");
    
    // Check if database exists
    const [results] = await sequelize.query("SHOW DATABASES");
    console.log("\n📊 Available databases:");
    results.forEach(db => console.log("  - " + db.Database));
    
    // Try to create our database if it doesn't exist
    await sequelize.query(`CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME}\``);
    console.log(`✅ Database '${process.env.DB_NAME}' ready`);
    
    await sequelize.close();
    return true;
  } catch (error) {
    console.error("❌ MySQL connection failed:", error.message);
    console.log("\n🔧 Troubleshooting tips:");
    console.log("1. Make sure MySQL service is running");
    console.log("2. Check if password is correct");
    console.log("3. Verify MySQL is on port 3306");
    console.log("4. Try: mysql -u root -pNewRootPass123!");
    return false;
  }
}

testConnection();
