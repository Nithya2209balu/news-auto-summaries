const express = require('express');
const router = express.Router();
const articleController = require('../controllers/articleController');
const { protect, authorize } = require('../middleware/auth');
const upload = require('../middleware/upload');

// Public routes
router.get('/', articleController.getArticles);
router.get('/search', articleController.searchArticles);
router.get('/trending', articleController.getTrendingArticles);
router.get('/:id', articleController.getArticleById);
router.put('/:id/view', articleController.incrementView);

// Protected routes (readers can like, comment, bookmark)
router.post('/:id/like', protect, articleController.likeArticle);
router.post('/:id/comment', protect, articleController.addComment);
router.post('/:id/bookmark', protect, articleController.bookmarkArticle);

// Editor and Admin routes
router.post(
  '/',
  protect,
  authorize('editor', 'admin'),
  upload.single('featuredImage'),
  articleController.createArticle
);

router.put(
  '/:id',
  protect,
  authorize('editor', 'admin'),
  upload.single('featuredImage'),
  articleController.updateArticle
);

router.delete(
  '/:id',
  protect,
  authorize('editor', 'admin'),
  articleController.deleteArticle
);

// Process article (summarize & classify)
router.post(
  '/:id/process',
  protect,
  authorize('editor', 'admin'),
  articleController.processArticle
);

module.exports = router;

