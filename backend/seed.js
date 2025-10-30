const mongoose = require('mongoose');
const Product = require('./models/Product');
require('dotenv').config();

// Sample products for the shopping cart demo
// Using Unsplash images for better visual appeal
const sampleProducts = [
  {
    name: "Wireless Bluetooth Headphones",
    description: "Premium noise-cancelling wireless headphones with 30-hour battery life and crystal clear sound quality.",
    price: 199.99,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
    category: "Electronics",
    stock: 50,
    rating: 4.8,
    reviews: 1247
  },
  {
    name: "Smart Fitness Watch",
    description: "Advanced fitness tracking with heart rate monitor, GPS, and water resistance up to 50 meters.",
    price: 299.99,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
    category: "Electronics",
    stock: 75,
    rating: 4.6,
    reviews: 892
  },
  {
    name: "Organic Cotton T-Shirt",
    description: "Comfortable and sustainable organic cotton t-shirt available in multiple colors and sizes.",
    price: 29.99,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",
    category: "Clothing",
    stock: 200,
    rating: 4.4,
    reviews: 156
  },
  {
    name: "Stainless Steel Water Bottle",
    description: "Insulated stainless steel water bottle that keeps drinks cold for 24 hours or hot for 12 hours.",
    price: 24.99,
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500",
    category: "Accessories",
    stock: 150,
    rating: 4.7,
    reviews: 423
  },
  {
    name: "Wireless Charging Pad",
    description: "Fast wireless charging pad compatible with all Qi-enabled devices. Sleek design with LED indicator.",
    price: 39.99,
    image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=500",
    category: "Electronics",
    stock: 100,
    rating: 4.5,
    reviews: 678
  },
  {
    name: "Leather Crossbody Bag",
    description: "Handcrafted genuine leather crossbody bag with multiple compartments and adjustable strap.",
    price: 89.99,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500",
    category: "Accessories",
    stock: 60,
    rating: 4.6,
    reviews: 234
  },
  {
    name: "Bluetooth Speaker",
    description: "Portable Bluetooth speaker with 360-degree sound, waterproof design, and 20-hour battery life.",
    price: 79.99,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500",
    category: "Electronics",
    stock: 80,
    rating: 4.3,
    reviews: 567
  },
  {
    name: "Yoga Mat Premium",
    description: "Non-slip yoga mat made from eco-friendly materials with excellent cushioning and durability.",
    price: 49.99,
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=500",
    category: "Sports",
    stock: 120,
    rating: 4.7,
    reviews: 345
  },
  {
    name: "Coffee Maker Deluxe",
    description: "Programmable coffee maker with thermal carafe, 12-cup capacity, and auto-shutoff feature.",
    price: 129.99,
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500",
    category: "Home & Kitchen",
    stock: 45,
    rating: 4.4,
    reviews: 189
  },
  {
    name: "LED Desk Lamp",
    description: "Adjustable LED desk lamp with touch control, USB charging port, and multiple brightness levels.",
    price: 34.99,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500",
    category: "Home & Kitchen",
    stock: 90,
    rating: 4.5,
    reviews: 278
  }
];

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/shopping-cart', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('Connected to MongoDB');

    // Clear existing products
    await Product.deleteMany({});
    console.log('Cleared existing products');

    // Insert sample products
    await Product.insertMany(sampleProducts);
    console.log(`Inserted ${sampleProducts.length} sample products`);

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

// Run the seed function
seedDatabase();
