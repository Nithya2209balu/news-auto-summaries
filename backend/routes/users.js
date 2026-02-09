const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { protect, authorize } = require('../middleware/auth');

// Protected routes (user themselves)
router.get('/profile', protect, userController.getProfile);
router.get('/bookmarks', protect, userController.getBookmarks);
router.get('/reading-history', protect, userController.getReadingHistory);

// Admin only routes
router.get('/', protect, authorize('admin'), userController.getAllUsers);
router.get('/:id', protect, authorize('admin'), userController.getUserById);
router.put('/:id/role', protect, authorize('admin'), userController.updateUserRole);
router.delete('/:id', protect, authorize('admin'), userController.deleteUser);

module.exports = router;

