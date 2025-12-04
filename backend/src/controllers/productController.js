const asyncHandler = require('express-async-handler');
const Product = require('../models/Product');
const Category = require('../models/Category');

// @desc    Get all products
// @route   GET /api/products
// @access  Public
const getProducts = asyncHandler(async (req, res) => {
  const {
    keyword,
    category,
    brand,
    minPrice,
    maxPrice,
    sort,
    page = 1,
    limit = 12,
    inStock,
    featured,
    tags
  } = req.query;

  // Build query
  let query = { isActive: true };

  // Keyword search
  if (keyword) {
    query.$text = { $search: keyword };
  }

  // Category filter
  if (category) {
    if (Array.isArray(category)) {
      query.category = { $in: category };
    } else {
      query.category = category;
    }
  }

  // Brand filter
  if (brand) {
    if (Array.isArray(brand)) {
      query.brand = { $in: brand };
    } else {
      query.brand = brand;
    }
  }

  // Price range filter
  if (minPrice || maxPrice) {
    query.price = {};
    if (minPrice) query.price.$gte = Number(minPrice);
    if (maxPrice) query.price.$lte = Number(maxPrice);
  }

  // Stock filter
  if (inStock === 'true') {
    query.quantity = { $gt: 0 };
  }

  // Featured filter
  if (featured === 'true') {
    query.isFeatured = true;
  }

  // Tags filter
  if (tags) {
    const tagArray = Array.isArray(tags) ? tags : [tags];
    query.tags = { $in: tagArray };
  }

  // Execute query with pagination
  const pageNum = parseInt(page);
  const pageSize = parseInt(limit);
  const skip = (pageNum - 1) * pageSize;

  // Build sort
  let sortOption = {};
  if (sort) {
    switch (sort) {
      case 'price-low':
        sortOption = { price: 1 };
        break;
      case 'price-high':
        sortOption = { price: -1 };
        break;
      case 'rating':
        sortOption = { rating: -1 };
        break;
      case 'newest':
        sortOption = { createdAt: -1 };
        break;
      case 'popular':
        sortOption = { sold: -1 };
        break;
      default:
        sortOption = { createdAt: -1 };
    }
  }

  const products = await Product.find(query)
    .populate('category', 'name slug')
    .sort(sortOption)
    .skip(skip)
    .limit(pageSize);

  // Get total count for pagination
  const total = await Product.countDocuments(query);

  // Get brands for filters
  const brands = await Product.distinct('brand', query);

  res.json({
    success: true,
    count: products.length,
    total,
    totalPages: Math.ceil(total / pageSize),
    currentPage: pageNum,
    brands,
    data: products
  });
});

// @desc    Get single product
// @route   GET /api/products/:id
// @access  Public
const getProductById = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id)
    .populate('category', 'name slug')
    .populate({
      path: 'reviews',
      populate: {
        path: 'user',
        select: 'name avatar'
      }
    });

  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  // Increment view count (optional - you can add a viewCount field)
  product.views = (product.views || 0) + 1;
  await product.save();

  res.json({
    success: true,
    data: product
  });
});

// @desc    Get products by slug
// @route   GET /api/products/slug/:slug
// @access  Public
const getProductBySlug = asyncHandler(async (req, res) => {
  const product = await Product.findOne({ slug: req.params.slug })
    .populate('category', 'name slug')
    .populate({
      path: 'reviews',
      populate: {
        path: 'user',
        select: 'name avatar'
      }
    });

  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  res.json({
    success: true,
    data: product
  });
});

// @desc    Create product
// @route   POST /api/products
// @access  Private/Admin
const createProduct = asyncHandler(async (req, res) => {
  const product = new Product({
    ...req.body,
    createdBy: req.user.id
  });

  const createdProduct = await product.save();
  
  res.status(201).json({
    success: true,
    data: createdProduct
  });
});

// @desc    Update product
// @route   PUT /api/products/:id
// @access  Private/Admin
const updateProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  // Update product
  Object.keys(req.body).forEach(key => {
    product[key] = req.body[key];
  });
  
  product.updatedBy = req.user.id;
  
  const updatedProduct = await product.save();

  res.json({
    success: true,
    data: updatedProduct
  });
});

// @desc    Delete product
// @route   DELETE /api/products/:id
// @access  Private/Admin
const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  // Soft delete (mark as inactive)
  product.isActive = false;
  await product.save();

  res.json({
    success: true,
    message: 'Product deactivated'
  });
});

// @desc    Get featured products
// @route   GET /api/products/featured
// @access  Public
const getFeaturedProducts = asyncHandler(async (req, res) => {
  const limit = req.query.limit || 8;
  
  const products = await Product.find({ 
    isFeatured: true, 
    isActive: true,
    quantity: { $gt: 0 }
  })
  .sort({ createdAt: -1 })
  .limit(parseInt(limit))
  .populate('category', 'name slug');

  res.json({
    success: true,
    count: products.length,
    data: products
  });
});

// @desc    Get new arrivals
// @route   GET /api/products/new-arrivals
// @access  Public
const getNewArrivals = asyncHandler(async (req, res) => {
  const limit = req.query.limit || 8;
  const days = req.query.days || 30;
  
  const date = new Date();
  date.setDate(date.getDate() - days);
  
  const products = await Product.find({ 
    isActive: true,
    createdAt: { $gte: date }
  })
  .sort({ createdAt: -1 })
  .limit(parseInt(limit))
  .populate('category', 'name slug');

  res.json({
    success: true,
    count: products.length,
    data: products
  });
});

// @desc    Get related products
// @route   GET /api/products/:id/related
// @access  Public
const getRelatedProducts = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  const limit = req.query.limit || 4;
  
  const relatedProducts = await Product.find({
    _id: { $ne: product._id },
    category: product.category,
    isActive: true,
    quantity: { $gt: 0 }
  })
  .limit(parseInt(limit))
  .populate('category', 'name slug');

  res.json({
    success: true,
    count: relatedProducts.length,
    data: relatedProducts
  });
});

// @desc    Get best selling products
// @route   GET /api/products/best-selling
// @access  Public
const getBestSellingProducts = asyncHandler(async (req, res) => {
  const limit = req.query.limit || 8;
  
  const products = await Product.find({ 
    isActive: true,
    quantity: { $gt: 0 }
  })
  .sort({ sold: -1 })
  .limit(parseInt(limit))
  .populate('category', 'name slug');

  res.json({
    success: true,
    count: products.length,
    data: products
  });
});

// @desc    Get low stock products (admin only)
// @route   GET /api/products/low-stock
// @access  Private/Admin
const getLowStockProducts = asyncHandler(async (req, res) => {
  const products = await Product.find({
    quantity: { $lte: 10 },
    isActive: true
  })
  .sort({ quantity: 1 })
  .populate('category', 'name');

  res.json({
    success: true,
    count: products.length,
    data: products
  });
});

// @desc    Get product statistics (admin only)
// @route   GET /api/products/stats
// @access  Private/Admin
const getProductStats = asyncHandler(async (req, res) => {
  const stats = await Product.aggregate([
    {
      $match: { isActive: true }
    },
    {
      $group: {
        _id: null,
        totalProducts: { $sum: 1 },
        totalStock: { $sum: '$quantity' },
        totalSold: { $sum: '$sold' },
        averagePrice: { $avg: '$price' },
        minPrice: { $min: '$price' },
        maxPrice: { $max: '$price' }
      }
    }
  ]);

  const lowStockCount = await Product.countDocuments({
    quantity: { $lte: 10 },
    isActive: true
  });

  const outOfStockCount = await Product.countDocuments({
    quantity: 0,
    isActive: true
  });

  res.json({
    success: true,
    data: {
      ...stats[0],
      lowStockCount,
      outOfStockCount
    }
  });
});

module.exports = {
  getProducts,
  getProductById,
  getProductBySlug,
  createProduct,
  updateProduct,
  deleteProduct,
  getFeaturedProducts,
  getNewArrivals,
  getRelatedProducts,
  getBestSellingProducts,
  getLowStockProducts,
  getProductStats
};