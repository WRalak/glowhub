const asyncHandler = require('express-async-handler');
const Order = require('../models/Order');
const Product = require('../models/Product');
const User = require('../models/User');

// @desc    Get dashboard statistics
// @route   GET /api/dashboard/stats
// @access  Private/Admin
const getDashboardStats = asyncHandler(async (req, res) => {
  // Get total revenue from completed orders
  const orders = await Order.find({ status: 'delivered' });
  const totalRevenue = orders.reduce((sum, order) => sum + order.totalPrice, 0);

  // Get counts
  const totalOrders = await Order.countDocuments();
  const totalProducts = await Product.countDocuments({ isActive: true });
  const totalUsers = await User.countDocuments();
  const pendingOrders = await Order.countDocuments({ status: 'pending' });

  // Get recent orders
  const recentOrders = await Order.find({})
    .sort('-createdAt')
    .limit(5)
    .populate('user', 'name email');

  // Get low stock products
  const lowStockProducts = await Product.find({
    quantity: { $lte: 10 },
    isActive: true
  }).limit(5);

  // Calculate average order value
  const averageOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;

  // Get monthly sales (simplified)
  const monthlySales = [
    { month: 'Jan', sales: 45000 },
    { month: 'Feb', sales: 52000 },
    { month: 'Mar', sales: 48000 },
    { month: 'Apr', sales: 61000 },
    { month: 'May', sales: 55000 },
    { month: 'Jun', sales: 72000 }
  ];

  // Get top selling products
  const topProducts = await Product.find({ isActive: true })
    .sort('-sold')
    .limit(5)
    .select('name sold price');

  res.json({
    success: true,
    data: {
      totalRevenue,
      totalOrders,
      totalProducts,
      totalUsers,
      pendingOrders,
      averageOrderValue,
      recentOrders,
      lowStockProducts,
      monthlySales,
      topProducts
    }
  });
});

module.exports = {
  getDashboardStats
};