const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/news_summarizer';

async function fixDatabase() {
  try {
    console.log('🔧 Starting database cleanup...');
    console.log('Connecting to MongoDB...');
    
    await mongoose.connect(MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    
    console.log('✓ Connected successfully\n');

    const db = mongoose.connection.db;
    
    if (!db) {
      throw new Error('Database connection not established');
    }

    // Drop the articles collection
    console.log('Dropping articles collection (if exists)...');
    try {
      await db('news_summarize').collection('articles').drop();
      console.log('✓ Articles collection dropped');
    } catch (err) {
      if (err.codeName === 'NamespaceNotFound') {
        console.log('ℹ Articles collection does not exist (this is fine)');
      } else {
        throw err;
      }
    }

    // Drop the categories collection
    console.log('Dropping categories collection (if exists)...');
    try {
      await db('news_summarize').collection('categories').drop();
      console.log('✓ Categories collection dropped');
    } catch (err) {
      if (err.codeName === 'NamespaceNotFound') {
        console.log('ℹ Categories collection does not exist (this is fine)');
      } else {
        throw err;
      }
    }

    // Drop the users collection
    console.log('Dropping users collection (if exists)...');
    try {
      await db('news_summarize').collection('users').drop();
      console.log('✓ Users collection dropped');
    } catch (err) {
      if (err.codeName === 'NamespaceNotFound') {
        console.log('ℹ Users collection does not exist (this is fine)');
      } else {
        throw err;
      }
    }

    console.log('\n✅ Database cleaned successfully!');
    console.log('\n📝 Next steps:');
    console.log('   1. Run: npm run seed (to add sample data)');
    console.log('   2. Or restart your backend server\n');

    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error fixing database:', error);
    await mongoose.connection.close();
    process.exit(1);
  }
}

// Run the cleanup
fixDatabase();

