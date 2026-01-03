require('dotenv').config();
const mysql = require('mysql2/promise');

async function find() {
  const cfg = {
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || process.env.DB_PASS || '',
    port: process.env.DB_PORT ? parseInt(process.env.DB_PORT) : 3306,
    multipleStatements: true
  };

  try {
    const conn = await mysql.createConnection(cfg);
    console.log('Connected to MySQL host', cfg.host);

    const [rows] = await conn.query("SELECT SCHEMA_NAME FROM INFORMATION_SCHEMA.SCHEMATA WHERE SCHEMA_NAME LIKE '%supermarket%';");
    if (!rows || rows.length === 0) {
      console.log('No databases found matching "%supermarket%"');
    } else {
      console.log('Databases matching "%supermarket%":');
      rows.forEach(r => console.log('-', r.SCHEMA_NAME));
    }

    const [datadirRow] = await conn.query("SELECT @@datadir AS datadir;");
    if (datadirRow && datadirRow[0] && datadirRow[0].datadir) {
      console.log('MySQL datadir:', datadirRow[0].datadir);
    }

    await conn.end();
  } catch (err) {
    console.error('Error connecting to MySQL:', err.message);
    process.exitCode = 2;
  }
}

find();
