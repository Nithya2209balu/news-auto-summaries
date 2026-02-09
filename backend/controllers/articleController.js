const Article = require('../models/Article');
const User = require('../models/User');
const summarizationService = require('../services/summarizationService');
const classificationService = require('../services/classificationService');

// @desc    Get all articles with pagination and filters
// @route   GET /api/articles
// @access  Public
exports.getArticles = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    let query = { status: 'published' };

    if (req.query.category) {
      query.categories = req.query.category;
    }

    if (req.query.author) {
      query.author = req.query.author;
    }

    let sortOptions = {};
    switch (req.query.sort) {
      case 'views':
        sortOptions = { views: -1 };
        break;
      case 'likes':
        sortOptions = { likes: -1 };
        break;
      case 'oldest':
        sortOptions = { publishedAt: 1 };
        break;
      default:
        sortOptions = { publishedAt: -1 };
    }

    const articles = await Article.find(query)
      .sort(sortOptions)
      .limit(limit)
      .skip(skip)
      .populate('authorId', 'name avatar')
      .select('-content');

    const total = await Article.countDocuments(query);

    res.json({
      success: true,
      data: articles,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('Get articles error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching articles',
      error: error.message
    });
  }
};

// @desc    Get single article by ID
// @route   GET /api/articles/:id
// @access  Public
exports.getArticleById = async (req, res) => {
  try {
    const article = await Article.findById(req.params.id)
      .populate('authorId', 'name avatar bio')
      .populate('comments.user', 'name avatar')
      .populate('likes', 'name');

    if (!article) {
      return res.status(404).json({
        success: false,
        message: 'Article not found'
      });
    }

    res.json({
      success: true,
      data: article
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching article',
      error: error.message
    });
  }
};

// @desc    Create new article
// @route   POST /api/articles
// @access  Private (Editor, Admin)
exports.createArticle = async (req, res) => {
  try {
    const articleData = {
      ...req.body,
      authorId: req.user.id,
      author: req.user.name
    };

    if (req.file) {
      articleData.featuredImage = `/uploads/${req.file.filename}`;
    }

    const article = await Article.create(articleData);

    if (article.content) {
      try {
        const summary = await summarizationService.summarize(article.content);
        article.summary = summary;
        article.processingStatus.summarized = true;

        const categories = await classificationService.classify(
          article.title + ' ' + article.content
        );
        if (categories && categories.length > 0) {
          article.categories = categories;
          article.processingStatus.classified = true;
        }

        article.isProcessed = true;
        await article.save();
      } catch (processingError) {
        console.error('Auto-processing error:', processingError);
      }
    }

    res.status(201).json({
      success: true,
      data: article,
      message: 'Article created successfully'
    });
  } catch (error) {
    console.error('Create article error:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating article',
      error: error.message
    });
  }
};

// @desc    Update article
// @route   PUT /api/articles/:id
// @access  Private (Editor, Admin)
exports.updateArticle = async (req, res) => {
  try {
    let article = await Article.findById(req.params.id);

    if (!article) {
      return res.status(404).json({
        success: false,
        message: 'Article not found'
      });
    }

    if (req.user.role !== 'admin' && article.authorId.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this article'
      });
    }

    if (req.file) {
      req.body.featuredImage = `/uploads/${req.file.filename}`;
    }

    article = await Article.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    res.json({
      success: true,
      data: article,
      message: 'Article updated successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating article',
      error: error.message
    });
  }
};

// @desc    Delete article
// @route   DELETE /api/articles/:id
// @access  Private (Editor, Admin)
exports.deleteArticle = async (req, res) => {
  try {
    const article = await Article.findById(req.params.id);

    if (!article) {
      return res.status(404).json({
        success: false,
        message: 'Article not found'
      });
    }

    if (req.user.role !== 'admin' && article.authorId.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this article'
      });
    }

    await article.deleteOne();

    res.json({
      success: true,
      message: 'Article deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting article',
      error: error.message
    });
  }
};

// @desc    Search articles
// @route   GET /api/articles/search
// @access  Public
exports.searchArticles = async (req, res) => {
  try {
    const { q, category, page = 1, limit = 10 } = req.query;

    if (!q) {
      return res.status(400).json({
        success: false,
        message: 'Search query is required'
      });
    }

    let query = {
      status: 'published',
      $text: { $search: q }
    };

    if (category) {
      query.categories = category;
    }

    const skip = (page - 1) * limit;

    const articles = await Article.find(query)
      .sort({ score: { $meta: 'textScore' } })
      .limit(parseInt(limit))
      .skip(skip)
      .populate('authorId', 'name avatar')
      .select('-content');

    const total = await Article.countDocuments(query);

    res.json({
      success: true,
      data: articles,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error searching articles',
      error: error.message
    });
  }
};

// @desc    Get trending articles
// @route   GET /api/articles/trending
// @access  Public
exports.getTrendingArticles = async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 10;
    const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);

    const articles = await Article.find({
      status: 'published',
      publishedAt: { $gte: sevenDaysAgo }
    })
      .sort({ views: -1 })
      .limit(limit)
      .populate('authorId', 'name avatar')
      .select('-content');

    res.json({
      success: true,
      data: articles
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching trending articles',
      error: error.message
    });
  }
};

// @desc    Increment article view
// @route   PUT /api/articles/:id/view
// @access  Public
exports.incrementView = async (req, res) => {
  try {
    const article = await Article.findById(req.params.id);
    
    if (!article) {
      return res.status(404).json({
        success: false,
        message: 'Article not found'
      });
    }

    await article.incrementViews();

    res.json({
      success: true,
      views: article.views
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating views',
      error: error.message
    });
  }
};

// @desc    Like/unlike article
// @route   POST /api/articles/:id/like
// @access  Private
exports.likeArticle = async (req, res) => {
  try {
    const article = await Article.findById(req.params.id);

    if (!article) {
      return res.status(404).json({
        success: false,
        message: 'Article not found'
      });
    }

    const userIndex = article.likes.indexOf(req.user.id);

    if (userIndex > -1) {
      article.likes.splice(userIndex, 1);
    } else {
      article.likes.push(req.user.id);
    }

    await article.save();

    res.json({
      success: true,
      likes: article.likes.length,
      liked: userIndex === -1
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error liking article',
      error: error.message
    });
  }
};

// @desc    Add comment to article
// @route   POST /api/articles/:id/comment
// @access  Private
exports.addComment = async (req, res) => {
  try {
    const article = await Article.findById(req.params.id);

    if (!article) {
      return res.status(404).json({
        success: false,
        message: 'Article not found'
      });
    }

    const comment = {
      user: req.user.id,
      text: req.body.text
    };

    article.comments.push(comment);
    await article.save();

    await article.populate('comments.user', 'name avatar');

    res.json({
      success: true,
      data: article.comments[article.comments.length - 1]
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error adding comment',
      error: error.message
    });
  }
};

// @desc    Bookmark article
// @route   POST /api/articles/:id/bookmark
// @access  Private
exports.bookmarkArticle = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    const articleId = req.params.id;

    const bookmarkIndex = user.bookmarks.indexOf(articleId);

    if (bookmarkIndex > -1) {
      user.bookmarks.splice(bookmarkIndex, 1);
    } else {
      user.bookmarks.push(articleId);
    }

    await user.save();

    res.json({
      success: true,
      bookmarked: bookmarkIndex === -1
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error bookmarking article',
      error: error.message
    });
  }
};

// @desc    Process article (summarize & classify)
// @route   POST /api/articles/:id/process
// @access  Private (Editor, Admin)
exports.processArticle = async (req, res) => {
  try {
    const article = await Article.findById(req.params.id);

    if (!article) {
      return res.status(404).json({
        success: false,
        message: 'Article not found'
      });
    }

    const summary = await summarizationService.summarize(article.content);
    article.summary = summary;
    article.processingStatus.summarized = true;

    const categories = await classificationService.classify(
      article.title + ' ' + article.content
    );
    if (categories && categories.length > 0) {
      article.categories = categories;
      article.processingStatus.classified = true;
    }

    article.isProcessed = true;
    await article.save();

    res.json({
      success: true,
      data: article,
      message: 'Article processed successfully'
    });
  } catch (error) {
    console.error('Process article error:', error);
    res.status(500).json({
      success: false,
      message: 'Error processing article',
      error: error.message
    });
  }
};

