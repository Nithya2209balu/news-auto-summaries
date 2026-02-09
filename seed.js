const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

// Import database connection
const connectDB = require('./backend/config/db');

// Import models
const User = require('./backend/models/User');
const Article = require('./backend/models/Article');
const Category = require('./backend/models/Category');

// Sample data
const categories = [
  { name: 'Politics', slug: 'politics', description: 'Political news and analysis', icon: '🏛️', color: '#DC2626' },
  { name: 'Sports', slug: 'sports', description: 'Sports news and updates', icon: '⚽', color: '#16A34A' },
  { name: 'Technology', slug: 'technology', description: 'Tech news and innovations', icon: '💻', color: '#2563EB' },
  { name: 'Health', slug: 'health', description: 'Health and wellness news', icon: '🏥', color: '#DC2626' },
  { name: 'Entertainment', slug: 'entertainment', description: 'Entertainment and celebrity news', icon: '🎬', color: '#9333EA' },
  { name: 'Business', slug: 'business', description: 'Business and economic news', icon: '💼', color: '#CA8A04' },
  { name: 'Science', slug: 'science', description: 'Scientific discoveries and research', icon: '🔬', color: '#0891B2' },
  { name: 'World', slug: 'world', description: 'International news', icon: '🌍', color: '#4B5563' },
  { name: 'Education', slug: 'education', description: 'Education news and resources', icon: '📚', color: '#7C3AED' },
  { name: 'Environment', slug: 'environment', description: 'Environmental news and climate', icon: '🌿', color: '#059669' }
];

const users = [
  {
    name: 'Admin User',
    email: 'admin@newsai.com',
    password: 'admin123',
    role: 'admin'
  },
  {
    name: 'Editor John',
    email: 'editor@newsai.com',
    password: 'editor123',
    role: 'editor'
  },
  {
    name: 'Reader Jane',
    email: 'reader@newsai.com',
    password: 'reader123',
    role: 'reader'
  }
];

const sampleArticles = [
  {
    title: 'Breaking: AI Revolution Transforms News Industry',
    content: 'Artificial Intelligence is revolutionizing the news industry with automated summarization and intelligent classification. News organizations are adopting AI-powered tools to process vast amounts of information quickly and efficiently. This technology enables journalists to focus on in-depth reporting while AI handles routine tasks. The integration of natural language processing has improved content discovery and reader engagement significantly.',
    categories: ['Technology', 'Business'],
    tags: ['AI', 'Innovation', 'News'],
    status: 'published'
  },
  {
    title: 'Climate Summit Announces Major Carbon Reduction Goals',
    content: 'World leaders gathered at the international climate summit to announce ambitious carbon reduction targets. The agreement includes commitments from over 190 countries to reduce greenhouse gas emissions by 50% by 2030. Scientists praise the initiative while emphasizing the need for immediate action. The summit also addressed funding for developing nations to transition to renewable energy sources.',
    categories: ['Environment', 'World'],
    tags: ['Climate', 'Environment', 'Politics'],
    status: 'published'
  },
  {
    title: 'New Study Reveals Benefits of Mediterranean Diet',
    content: 'A comprehensive 10-year study published in a leading medical journal shows that the Mediterranean diet significantly reduces the risk of heart disease and improves overall health. Researchers followed 50,000 participants and found that those adhering to the diet had a 30% lower risk of cardiovascular events. The diet emphasizes fruits, vegetables, whole grains, olive oil, and lean proteins.',
    categories: ['Health', 'Science'],
    tags: ['Health', 'Nutrition', 'Research'],
    status: 'published'
  },
  {
    title: 'Tech Giant Announces Revolutionary Quantum Computer',
    content: 'A major technology company unveiled its latest quantum computer, claiming a breakthrough in computational power. The new system can solve complex problems in minutes that would take traditional supercomputers thousands of years. Applications include drug discovery, financial modeling, and climate prediction. Industry experts call it a game-changer for scientific research.',
    categories: ['Technology', 'Science'],
    tags: ['Quantum Computing', 'Innovation', 'Technology'],
    status: 'published'
  },
  {
    title: 'Championship Finals Draw Record-Breaking Viewership',
    content: 'The season finals attracted over 100 million viewers worldwide, setting a new record for sports broadcasting. The thrilling match went into overtime, with the home team securing victory in the final seconds. Social media platforms reported unprecedented engagement during the game. Advertisers and sponsors are celebrating the massive audience reach.',
    categories: ['Sports', 'Entertainment'],
    tags: ['Sports', 'Championship', 'Records'],
    status: 'published'
  }
];

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await connectDB();
    console.log('Starting database seed...');

    // Clear existing data
    await User.deleteMany({});
    await Article.deleteMany({});
    await Category.deleteMany({});
    console.log('Cleared existing data');

    // Create categories
    const createdCategories = await Category.insertMany(categories);
    console.log(`Created ${createdCategories.length} categories`);

    // Create users
    const createdUsers = [];
    for (const userData of users) {
      const user = await User.create(userData);
      createdUsers.push(user);
      console.log(`Created user: ${user.name} (${user.email})`);
    }

    // Create articles
    const editor = createdUsers.find(u => u.role === 'editor');
    const admin = createdUsers.find(u => u.role === 'admin');

    for (const articleData of sampleArticles) {
      const author = Math.random() > 0.5 ? editor : admin;
      
      const article = await Article.create({
        ...articleData,
        author: author.name,
        authorId: author._id,
        summary: articleData.content.substring(0, 150) + '...',
        views: Math.floor(Math.random() * 1000),
        publishedAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000) // Random date in last 30 days
      });
      
      console.log(`Created article: ${article.title}`);
    }

    console.log('\n✅ Database seeded successfully!');
    console.log('\nTest Accounts:');
    console.log('=====================================');
    console.log('Admin: admin@newsai.com / admin123');
    console.log('Editor: editor@newsai.com / editor123');
    console.log('Reader: reader@newsai.com / reader123');
    console.log('=====================================\n');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();

