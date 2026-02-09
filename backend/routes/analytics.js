const express = require('express');
const router = express.Router();
const analyticsController = require('../controllers/analyticsController');
const { protect, authorize } = require('../middleware/auth');

// Admin only routes
router.get('/dashboard', protect, authorize('admin', 'editor'), analyticsController.getDashboardStats);
router.get('/articles/top', protect, authorize('admin', 'editor'), analyticsController.getTopArticles);
router.get('/categories/distribution', protect, authorize('admin', 'editor'), analyticsController.getCategoryDistribution);
router.get('/users/stats', protect, authorize('admin'), analyticsController.getUserStats);

module.exports = router;

