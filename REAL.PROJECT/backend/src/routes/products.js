const express = require("express");
const router = express.Router();
const db = require("../models");

// @route   GET /api/products
// @desc    Get all products
// @access  Public
router.get("/", async (req, res) => {
  try {
    const products = await db.Product.findAll({
      include: [{ model: db.Category }]
    });
    
    res.json({
      success: true,
      count: products.length,
      data: products
    });
  } catch (error) {
    console.error("Products error:", error);
    res.status(500).json({
      success: false,
      message: "Server error fetching products"
    });
  }
});

// @route   GET /api/products/:id
// @desc    Get single product
// @access  Public
router.get("/:id", async (req, res) => {
  try {
    const product = await db.Product.findByPk(req.params.id, {
      include: [{ model: db.Category }]
    });
    
    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found"
      });
    }
    
    res.json({
      success: true,
      data: product
    });
  } catch (error) {
    console.error("Product error:", error);
    res.status(500).json({
      success: false,
      message: "Server error fetching product"
    });
  }
});

// @route   GET /api/products/featured
// @desc    Get featured products
// @access  Public
router.get("/featured", async (req, res) => {
  try {
    const products = await db.Product.findAll({
      where: { isFeatured: true },
      limit: 6,
      include: [{ model: db.Category }]
    });
    
    res.json({
      success: true,
      count: products.length,
      data: products
    });
  } catch (error) {
    console.error("Featured products error:", error);
    res.status(500).json({
      success: false,
      message: "Server error fetching featured products"
    });
  }
});

// @route   GET /api/products/test
// @desc    Test products route
// @access  Public
router.get("/test", (req, res) => {
  res.json({
    success: true,
    message: "Products route is working!",
    endpoints: {
      all: "GET /api/products",
      single: "GET /api/products/:id",
      featured: "GET /api/products/featured"
    }
  });
});

module.exports = router;
