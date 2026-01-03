require('dotenv').config();
const bcrypt = require('bcryptjs');
(async ()=>{
  try{
    const db = require('./src/models');
    const username = 'cli_direct_' + Date.now();
    const email = username + '@example.com';
    const password = 'TestPass123!';
    const hashed = await bcrypt.hash(password, 10);
    const user = await db.User.create({ username, email, password: hashed });
    console.log('Created user id', user.id, 'email', user.email);
    process.exit(0);
  }catch(e){
    console.error('ERR', e.message);
    process.exit(2);
  }
})();
