require("dotenv").config();
const express = require("express");

console.log("Testing server.js model loading with FULL error...\n");

let db = null;
let dbConnected = false;

try {
  console.log(" Loading models...");
  db = require("./src/models");
  console.log(" Models loaded!");
  dbConnected = true;
  
  console.log("\n Model names:");
  Object.keys(db).forEach(key => {
    if (!['sequelize', 'Sequelize'].includes(key)) {
      console.log(`  - ${key}`);
    }
  });
  
} catch (error) {
  console.error(" MODELS LOADING FAILED!");
  console.error("Error message:", error.message);
  console.error("\nFull error stack:");
  console.error(error.stack);
  
  // Check if it's a nested error
  if (error.originalError) {
    console.error("\nOriginal error:", error.originalError.message);
  }
}
