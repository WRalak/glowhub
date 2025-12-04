const express = require('express');
const router = express.Router();
const { protect, admin } = require('../middleware/authMiddleware');
const { getDashboardStats } = require('../controllers/dashboardController');

router.use(protect, admin);

router.get('/stats', getDashboardStats);

module.exports = router;