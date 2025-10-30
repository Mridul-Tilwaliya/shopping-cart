const express = require('express');
const Cart = require('../models/Cart');
const Product = require('../models/Product');
const { v4: uuidv4 } = require('uuid');
const { body, validationResult } = require('express-validator');

const router = express.Router();

// Helper function to get or create cart
const getOrCreateCart = async (sessionId) => {
  let cart = await Cart.findOne({ sessionId }).populate('items.productId');
  
  if (!cart) {
    cart = new Cart({ 
      sessionId,
      items: [],
      total: 0,
      itemCount: 0
    });
    await cart.save();
  }
  
  return cart;
};

// GET /api/cart - Get current cart
router.get('/', async (req, res) => {
  try {
    const sessionId = req.headers['x-session-id'] || uuidv4();
    console.log('Getting cart for session:', sessionId);
    const cart = await getOrCreateCart(sessionId);
    
    res.json({
      success: true,
      data: {
        sessionId: cart.sessionId,
        items: cart.items,
        total: cart.total,
        itemCount: cart.itemCount
      }
    });
  } catch (error) {
    console.error('Error fetching cart:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch cart'
    });
  }
});

// POST /api/cart - Add item to cart
router.post('/', [
  body('productId').isMongoId().withMessage('Valid product ID is required'),
  body('quantity').isInt({ min: 1 }).withMessage('Quantity must be at least 1')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }

    const { productId, quantity } = req.body;
    const sessionId = req.headers['x-session-id'] || uuidv4();

    // Check if product exists and is in stock
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({
        success: false,
        error: 'Product not found'
      });
    }

    if (product.stock < quantity) {
      return res.status(400).json({
        success: false,
        error: 'Insufficient stock available'
      });
    }

    const cart = await getOrCreateCart(sessionId);
    
    // Check if item already exists in cart
    const existingItem = cart.items.find(item => item.productId.toString() === productId);
    
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.items.push({
        productId,
        quantity,
        price: product.price
      });
    }

    await cart.save();

    res.json({
      success: true,
      data: {
        sessionId: cart.sessionId,
        items: cart.items,
        total: cart.total,
        itemCount: cart.itemCount
      }
    });
  } catch (error) {
    console.error('Error adding to cart:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to add item to cart'
    });
  }
});

// PUT /api/cart/:id - Update item quantity
router.put('/:id', [
  body('quantity').isInt({ min: 1 }).withMessage('Quantity must be at least 1')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }

    const { quantity } = req.body;
    const sessionId = req.headers['x-session-id'] || uuidv4();
    const cart = await getOrCreateCart(sessionId);

    const item = cart.items.id(req.params.id);
    if (!item) {
      return res.status(404).json({
        success: false,
        error: 'Item not found in cart'
      });
    }

    // Check stock availability
    const product = await Product.findById(item.productId);
    if (product.stock < quantity) {
      return res.status(400).json({
        success: false,
        error: 'Insufficient stock available'
      });
    }

    item.quantity = quantity;
    await cart.save();

    res.json({
      success: true,
      data: {
        sessionId: cart.sessionId,
        items: cart.items,
        total: cart.total,
        itemCount: cart.itemCount
      }
    });
  } catch (error) {
    console.error('Error updating cart item:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to update cart item'
    });
  }
});

// DELETE /api/cart/:id - Remove item from cart
router.delete('/:id', async (req, res) => {
  try {
    const sessionId = req.headers['x-session-id'] || uuidv4();
    const cart = await getOrCreateCart(sessionId);

    const item = cart.items.id(req.params.id);
    if (!item) {
      return res.status(404).json({
        success: false,
        error: 'Item not found in cart'
      });
    }

    cart.items.pull(req.params.id);
    await cart.save();

    res.json({
      success: true,
      data: {
        sessionId: cart.sessionId,
        items: cart.items,
        total: cart.total,
        itemCount: cart.itemCount
      }
    });
  } catch (error) {
    console.error('Error removing cart item:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to remove cart item'
    });
  }
});

// DELETE /api/cart - Clear entire cart
router.delete('/', async (req, res) => {
  try {
    const sessionId = req.headers['x-session-id'] || uuidv4();
    const cart = await getOrCreateCart(sessionId);

    cart.items = [];
    await cart.save();

    res.json({
      success: true,
      data: {
        sessionId: cart.sessionId,
        items: cart.items,
        total: cart.total,
        itemCount: cart.itemCount
      }
    });
  } catch (error) {
    console.error('Error clearing cart:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to clear cart'
    });
  }
});

module.exports = router;
