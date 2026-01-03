const express = require("express");
const router = express.Router();
const { Order, OrderItem, Product, User } = require("../models");

// Create order
router.post("/", async (req, res) => {
  try {
    const { userId, items, deliveryAddress, phoneNumber, paymentMethod } = req.body;
    
    // Calculate total
    let totalAmount = 0;
    for (const item of items) {
      const product = await Product.findByPk(item.productId);
      if (!product) {
        return res.status(404).json({
          success: false,
          error: `Product ${item.productId} not found`
        });
      }
      totalAmount += product.price * item.quantity;
    }

    // Create order
    const order = await Order.create({
      userId,
      totalAmount,
      deliveryAddress,
      phoneNumber,
      paymentMethod,
      status: "pending"
    });

    // Create order items and update product quantities
    for (const item of items) {
      const product = await Product.findByPk(item.productId);
      
      // Update product quantity
      product.quantity -= item.quantity;
      await product.save();

      // Create order item
      await OrderItem.create({
        orderId: order.id,
        productId: item.productId,
        quantity: item.quantity,
        price: product.price
      });
    }

    res.status(201).json({
      success: true,
      message: "Order created successfully",
      order
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Get user orders
router.get("/user/:userId", async (req, res) => {
  try {
    const orders = await Order.findAll({
      where: { userId: req.params.userId },
      include: [{ model: OrderItem, include: [Product] }],
      order: [["createdAt", "DESC"]]
    });
    
    res.json({
      success: true,
      count: orders.length,
      orders
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Get all orders
router.get("/", async (req, res) => {
  try {
    const orders = await Order.findAll({
      include: [
        { model: User, attributes: ["id", "username", "email"] },
        { model: OrderItem, include: [Product] }
      ],
      order: [["createdAt", "DESC"]]
    });
    
    res.json({
      success: true,
      count: orders.length,
      orders
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Get dashboard stats
router.get("/stats/dashboard", async (req, res) => {
  try {
    const totalOrders = await Order.count();
    const totalRevenue = await Order.sum("totalAmount");
    const pendingOrders = await Order.count({ where: { status: "pending" } });
    const completedOrders = await Order.count({ where: { status: "delivered" } });

    res.json({
      success: true,
      stats: {
        totalOrders,
        totalRevenue: totalRevenue || 0,
        pendingOrders,
        completedOrders
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

module.exports = router;
