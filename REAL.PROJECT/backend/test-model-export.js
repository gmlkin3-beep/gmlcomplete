// Quick test of model export format
console.log("Testing model export format...\n");

const modelFiles = ["user.js", "product.js", "category.js", "order.js", "orderItem.js"];

modelFiles.forEach(file => {
  try {
    const model = require(`./src/models/${file}`);
    console.log(`${file}:`);
    console.log(`  Type: ${typeof model}`);
    console.log(`  Is function: ${typeof model === 'function'}`);
    console.log(`  Has init: ${model.init ? 'Yes' : 'No'}`);
    if (typeof model === 'object') {
      console.log(`  Keys: ${Object.keys(model).join(', ')}`);
    }
    console.log();
  } catch (error) {
    console.log(`${file}: ERROR - ${error.message}`);
    console.log();
  }
});
