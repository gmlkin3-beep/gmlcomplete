console.log("Testing individual model loading...\n");

// Test 1: Check what user.js exports
console.log("Test 1: user.js export");
try {
  const userModule = require("./src/models/user.js");
  console.log(" Loaded successfully");
  console.log("Type:", typeof userModule);
  console.log("Is function?", typeof userModule === 'function');
  
  if (typeof userModule === 'function') {
    console.log("Function length (params):", userModule.length);
  } else if (typeof userModule === 'object') {
    console.log("Object keys:", Object.keys(userModule).join(', '));
    if (userModule.default) {
      console.log("Has default export:", typeof userModule.default);
    }
  }
} catch (error) {
  console.error(" Error:", error.message);
  console.error("Stack:", error.stack.split('\n')[0]);
}

console.log("\n---\n");

// Test 2: Try to load with sequelize (as index.js does)
console.log("Test 2: Loading model with Sequelize");
const { Sequelize, DataTypes } = require("sequelize");

// Create a simple sequelize instance
const sequelize = new Sequelize({
  dialect: 'mysql',
  logging: false
});

try {
  const userModel = require("./src/models/user.js");
  console.log("Model loaded, type:", typeof userModel);
  
  if (typeof userModel === 'function') {
    console.log("Attempting to call function with sequelize...");
    const model = userModel(sequelize, DataTypes);
    console.log(" Model created:", model.name || 'unnamed');
  } else {
    console.log(" Model is not a function, cannot initialize");
  }
} catch (error) {
  console.error("Error:", error.message);
}
