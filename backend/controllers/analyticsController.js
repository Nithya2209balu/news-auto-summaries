const Article = require('../models/Article');
const User = require('../models/User');
const Category = require('../models/Category');

// @desc    Get dashboard statistics
// @route   GET /api/analytics/dashboard
// @access  Private (Admin, Editor)
exports.getDashboardStats = async (req, res) => {
  try {
    // Total counts
    const totalArticles = await Article.countDocuments({ status: 'published' });
    const totalUsers = await User.countDocuments();
    const totalCategories = await Category.countDocuments({ isActive: true });

    // Articles by status
    const articlesByStatus = await Article.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]);

    // Total views across all articles
    const viewsResult = await Article.aggregate([
      {
        $group: {
          _id: null,
          totalViews: { $sum: '$views' }
        }
      }
    ]);
    const totalViews = viewsResult.length > 0 ? viewsResult[0].totalViews : 0;

    // Recent articles (last 7 days)
    const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    const recentArticles = await Article.countDocuments({
      createdAt: { $gte: sevenDaysAgo },
      status: 'published'
    });

    // New users (last 30 days)
    const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
    const newUsers = await User.countDocuments({
      createdAt: { $gte: thirtyDaysAgo }
    });

    // Articles by category
    const categoryStats = await Article.aggregate([
      { $match: { status: 'published' } },
      { $unwind: '$categories' },
      {
        $group: {
          _id: '$categories',
          count: { $sum: 1 },
          totalViews: { $sum: '$views' }
        }
      },
      { $sort: { count: -1 } }
    ]);

    res.json({
      success: true,
      data: {
        overview: {
          totalArticles,
          totalUsers,
          totalCategories,
          totalViews,
          recentArticles,
          newUsers
        },
        articlesByStatus,
        categoryStats
      }
    });
  } catch (error) {
    console.error('Dashboard stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching dashboard statistics',
      error: error.message
    });
  }
};

// @desc    Get top performing articles
// @route   GET /api/analytics/articles/top
// @access  Private (Admin, Editor)
exports.getTopArticles = async (req, res) => {
  try {
    const metric = req.query.metric || 'views'; // views, likes, comments
    const limit = parseInt(req.query.limit) || 10;
    const period = req.query.period || 'all'; // all, week, month

    let dateFilter = {};
    if (period === 'week') {
      const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
      dateFilter = { publishedAt: { $gte: weekAgo } };
    } else if (period === 'month') {
      const monthAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
      dateFilter = { publishedAt: { $gte: monthAgo } };
    }

    let sortField = 'views';
    if (metric === 'likes') {
      sortField = 'likes';
    } else if (metric === 'comments') {
      sortField = 'comments';
    }

    const articles = await Article.find({ status: 'published', ...dateFilter })
      .sort({ [sortField]: -1 })
      .limit(limit)
      .populate('authorId', 'name avatar')
      .select('title summary featuredImage views likes comments publishedAt categories');

    // Add computed fields
    const articlesWithStats = articles.map(article => ({
      ...article.toObject(),
      likeCount: article.likes.length,
      commentCount: article.comments.length
    }));

    res.json({
      success: true,
      data: articlesWithStats,
      metric,
      period
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching top articles',
      error: error.message
    });
  }
};

// @desc    Get category distribution
// @route   GET /api/analytics/categories/distribution
// @access  Private (Admin, Editor)
exports.getCategoryDistribution = async (req, res) => {
  try {
    const distribution = await Article.aggregate([
      { $match: { status: 'published' } },
      { $unwind: '$categories' },
      {
        $group: {
          _id: '$categories',
          articleCount: { $sum: 1 },
          totalViews: { $sum: '$views' },
          avgViews: { $avg: '$views' }
        }
      },
      { $sort: { articleCount: -1 } }
    ]);

    // Calculate percentages
    const totalArticles = await Article.countDocuments({ status: 'published' });
    const distributionWithPercentage = distribution.map(item => ({
      category: item._id,
      articleCount: item.articleCount,
      percentage: ((item.articleCount / totalArticles) * 100).toFixed(2),
      totalViews: item.totalViews,
      avgViews: Math.round(item.avgViews)
    }));

    res.json({
      success: true,
      data: distributionWithPercentage,
      totalArticles
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching category distribution',
      error: error.message
    });
  }
};

// @desc    Get user statistics
// @route   GET /api/analytics/users/stats
// @access  Private (Admin)
exports.getUserStats = async (req, res) => {
  try {
    // Users by role
    const usersByRole = await User.aggregate([
      {
        $group: {
          _id: '$role',
          count: { $sum: 1 }
        }
      }
    ]);

    // Active users (logged in last 30 days) - simplified version
    const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
    const newUsersLast30Days = await User.countDocuments({
      createdAt: { $gte: thirtyDaysAgo }
    });

    // Total users
    const totalUsers = await User.countDocuments();

    // Users with most bookmarks
    const topReaders = await User.aggregate([
      {
        $project: {
          name: 1,
          email: 1,
          avatar: 1,
          bookmarkCount: { $size: '$bookmarks' }
        }
      },
      { $sort: { bookmarkCount: -1 } },
      { $limit: 10 }
    ]);

    res.json({
      success: true,
      data: {
        totalUsers,
        newUsersLast30Days,
        usersByRole,
        topReaders
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching user statistics',
      error: error.message
    });
  }
};

