require("dotenv").config();
const { Sequelize } = require('sequelize');

console.log(" Testing Sequelize Connection...");
console.log("Using credentials:");
console.log(`- Host: ${process.env.DB_HOST || 'localhost'}`);
console.log(`- User: ${process.env.DB_USER || 'root'}`);
console.log(`- Database: ${process.env.DB_NAME || 'supermarket_db'}`);
console.log(`- Password: ${process.env.DB_PASSWORD ? '***' : '(empty)'}`);

const sequelize = new Sequelize(
  process.env.DB_NAME || 'supermarket_db',
  process.env.DB_USER || 'root',
  process.env.DB_PASSWORD || 'NewRootPass123!',
  {
    host: process.env.DB_HOST || 'localhost',
    dialect: 'mysql',
    logging: false,
    port: 3306
  }
);

async function testConnection() {
  try {
    console.log('\n Connecting to database...');
    await sequelize.authenticate();
    console.log(' Connected successfully!');
    
    // Show tables
    const [tables] = await sequelize.query('SHOW TABLES');
    console.log('\n Tables found:');
    
    if (tables && tables.length > 0) {
      tables.forEach(table => {
        const tableName = Object.values(table)[0];
        console.log(`  - ${tableName}`);
      });
    } else {
      console.log('  (No tables found - database is empty)');
    }
    
    // Count records in each table
    console.log('\n Table record counts:');
    for (const table of tables || []) {
      const tableName = Object.values(table)[0];
      try {
        const [result] = await sequelize.query(`SELECT COUNT(*) as count FROM ${tableName}`);
        console.log(`  - ${tableName}: ${result[0].count} records`);
      } catch (e) {
        console.log(`  - ${tableName}: Error counting`);
      }
    }
    
    await sequelize.close();
    console.log('\n Test completed!');
    
  } catch (error) {
    console.error('\n Connection failed!');
    console.error('Error:', error.message);
    
    // More specific error handling
    if (error.original) {
      console.error('Original error:', error.original.code);
      console.error('SQL State:', error.original.sqlState);
    }
    
    console.error('\n Quick checks:');
    console.error('1. Run: net start | findstr MySQL');
    console.error('2. Check password in .env file');
    console.error('3. Try: mysql -u root -p"NewRootPass123!" -e "USE supermarket_db; SHOW TABLES;"');
  }
}

testConnection();
