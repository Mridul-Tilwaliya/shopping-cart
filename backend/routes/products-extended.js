const express = require('express');
const axios = require('axios');
const Product = require('../models/Product');

const router = express.Router();

// GET /api/products/sync - Sync with Fake Store API
router.get('/sync', async (req, res) => {
  try {
    console.log('Syncing products with Fake Store API...');
    
    // Fetch products from Fake Store API
    const response = await axios.get('https://fakestoreapi.com/products');
    const fakeProducts = response.data;

    let syncedCount = 0;
    let updatedCount = 0;

    for (const fakeProduct of fakeProducts) {
      // Check if product already exists
      const existingProduct = await Product.findOne({ 
        name: fakeProduct.title 
      });

      if (existingProduct) {
        // Update existing product
        existingProduct.price = fakeProduct.price;
        existingProduct.description = fakeProduct.description;
        existingProduct.image = fakeProduct.image;
        existingProduct.category = fakeProduct.category;
        existingProduct.rating = fakeProduct.rating.rate;
        existingProduct.reviews = fakeProduct.rating.count;
        await existingProduct.save();
        updatedCount++;
      } else {
        // Create new product
        const newProduct = new Product({
          name: fakeProduct.title,
          description: fakeProduct.description,
          price: fakeProduct.price,
          image: fakeProduct.image,
          category: fakeProduct.category,
          stock: Math.floor(Math.random() * 100) + 10, // Random stock between 10-110
          rating: fakeProduct.rating.rate,
          reviews: fakeProduct.rating.count
        });
        await newProduct.save();
        syncedCount++;
      }
    }

    res.json({
      success: true,
      message: 'Products synced successfully',
      data: {
        synced: syncedCount,
        updated: updatedCount,
        total: syncedCount + updatedCount
      }
    });

  } catch (error) {
    console.error('Error syncing products:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to sync products with Fake Store API'
    });
  }
});

// GET /api/products/search - Search products (bonus feature)
router.get('/search', async (req, res) => {
  try {
    const { q, category, minPrice, maxPrice, sortBy = 'name', sortOrder = 'asc' } = req.query;
    
    let query = { stock: { $gt: 0 } };

    // Text search
    if (q) {
      query.$or = [
        { name: { $regex: q, $options: 'i' } },
        { description: { $regex: q, $options: 'i' } }
      ];
    }

    // Category filter
    if (category) {
      query.category = { $regex: category, $options: 'i' };
    }

    // Price range filter
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = parseFloat(minPrice);
      if (maxPrice) query.price.$lte = parseFloat(maxPrice);
    }

    // Sort options
    const sortOptions = {};
    sortOptions[sortBy] = sortOrder === 'desc' ? -1 : 1;

    const products = await Product.find(query).sort(sortOptions);

    res.json({
      success: true,
      count: products.length,
      data: products
    });

  } catch (error) {
    console.error('Error searching products:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to search products'
    });
  }
});

// GET /api/products/categories - Get all categories (bonus feature)
router.get('/categories', async (req, res) => {
  try {
    const categories = await Product.distinct('category');
    res.json({
      success: true,
      data: categories
    });
  } catch (error) {
    console.error('Error fetching categories:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch categories'
    });
  }
});

module.exports = router;
