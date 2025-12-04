const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Product = require('../models/Product');
const Category = require('../models/Category');
require('dotenv').config();

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/glowhub');
    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Product.deleteMany({});
    await Category.deleteMany({});

    // Create Admin User
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@glowhub.com',
      password: 'Admin@123',
      phone: '+254700000000',
      role: 'admin',
      emailVerified: true
    });

    // Create Regular User
    const user = await User.create({
      name: 'John Doe',
      email: 'john@example.com',
      password: 'Password123',
      phone: '+254711222333',
      role: 'user',
      emailVerified: true
    });

    // Create Categories
    const categories = await Category.create([
      {
        name: 'Lipstick',
        slug: 'lipstick',
        description: 'Various shades of lipsticks',
        isActive: true
      },
      {
        name: 'Foundation',
        slug: 'foundation',
        description: 'Foundation products for all skin types',
        isActive: true
      },
      {
        name: 'Skincare',
        slug: 'skincare',
        description: 'Skincare and beauty products',
        isActive: true
      },
      {
        name: 'Mascara',
        slug: 'mascara',
        description: 'Eye mascara products',
        isActive: true
      },
      {
        name: 'Perfume',
        slug: 'perfume',
        description: 'Fragrances and perfumes',
        isActive: true
      }
    ]);

    // Create Sample Products
    const products = [
      {
        name: 'Matte Lipstick - Ruby Red',
        description: 'Long-lasting matte lipstick in ruby red shade',
        price: 1200,
        category: categories[0]._id,
        brand: 'Maybelline',
        quantity: 50,
        images: [{
          url: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=400',
          alt: 'Red Lipstick'
        }],
        isFeatured: true,
        tags: ['lipstick', 'matte', 'red']
      },
      {
        name: 'Liquid Foundation - Natural Beige',
        description: 'Oil-free liquid foundation for natural look',
        price: 2500,
        category: categories[1]._id,
        brand: 'L\'Oreal',
        quantity: 30,
        images: [{
          url: 'https://images.unsplash.com/photo-1611080621595-49d46f5f3cae?w=400',
          alt: 'Foundation'
        }],
        isFeatured: true,
        tags: ['foundation', 'liquid', 'beige']
      },
      {
        name: 'Anti-Aging Cream',
        description: 'Premium anti-aging cream for youthful skin',
        price: 4500,
        category: categories[2]._id,
        brand: 'Estee Lauder',
        quantity: 20,
        images: [{
          url: 'https://images.unsplash.com/photo-1556228578-9c360e2d0b4a?w=400',
          alt: 'Skincare Cream'
        }],
        tags: ['skincare', 'cream', 'anti-aging']
      },
      {
        name: 'Volume Boost Mascara',
        description: 'Mascara for dramatic volume and length',
        price: 1800,
        category: categories[3]._id,
        brand: 'MAC',
        quantity: 40,
        images: [{
          url: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400',
          alt: 'Mascara'
        }],
        isFeatured: true,
        tags: ['mascara', 'volume', 'eye-makeup']
      },
      {
        name: 'Floral Perfume - Rose Garden',
        description: 'Elegant floral perfume with rose notes',
        price: 3500,
        category: categories[4]._id,
        brand: 'Chanel',
        quantity: 25,
        images: [{
          url: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=400',
          alt: 'Perfume'
        }],
        tags: ['perfume', 'floral', 'rose']
      }
    ];

    await Product.insertMany(products);

    console.log('✅ Database seeded successfully!');
    console.log(`👑 Admin: admin@glowhub.com / Admin@123`);
    console.log(`👤 User: john@example.com / Password123`);
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding error:', error);
    process.exit(1);
  }
};

seedDatabase();