const { sequelize, Product, User, Category } = require('../models');

async function seedDatabase() {
  try {
    await sequelize.sync({ force: true });
    
    // Create admin user
    const adminUser = await User.create({
      username: 'admin',
      email: 'admin@supermarket.com',
      password: '$2a$10$YourHashedPasswordHere', // Use bcrypt.hashSync('admin123', 10)
      phoneNumber: '+254700000000',
      role: 'admin'
    });
    
    // Create categories
    const categories = await Category.bulkCreate([
      { name: 'Fruits', description: 'Fresh fruits' },
      { name: 'Vegetables', description: 'Fresh vegetables' },
      { name: 'Dairy', description: 'Milk and dairy products' },
      { name: 'Meat', description: 'Fresh meat and poultry' },
      { name: 'Bakery', description: 'Bread and baked goods' }
    ]);
    
    // Create products
    const products = await Product.bulkCreate([
      {
        name: 'Fresh Apples',
        description: 'Fresh red apples, 1kg',
        price: 150.00,
        category: 'Fruits',
        quantity: 100,
        imageUrl: 'https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
        isFeatured: true
      },
      // Add more products...
    ]);
    
    console.log('✅ Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  }
}

seedDatabase();