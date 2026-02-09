const axios = require('axios');

/**
 * Classification Service
 * Automatically classifies news articles into categories
 * Uses Hugging Face zero-shot classification or custom logic
 */

const HUGGINGFACE_API_URL = 'https://api-inference.huggingface.co/models/';
const CLASSIFICATION_MODEL = 'facebook/bart-large-mnli'; // Zero-shot classification model

// Predefined categories
const CATEGORIES = [
  'Politics',
  'Sports',
  'Technology',
  'Health',
  'Entertainment',
  'Business',
  'Science',
  'World',
  'Education',
  'Environment'
];

// Keywords for rule-based classification (fallback)
const CATEGORY_KEYWORDS = {
  'Politics': ['government', 'election', 'president', 'congress', 'senate', 'minister', 'parliament', 'political', 'vote', 'policy', 'law', 'legislation'],
  'Sports': ['football', 'basketball', 'soccer', 'baseball', 'tennis', 'game', 'player', 'team', 'championship', 'tournament', 'match', 'athlete', 'olympic'],
  'Technology': ['tech', 'software', 'ai', 'artificial intelligence', 'computer', 'app', 'digital', 'internet', 'smartphone', 'gadget', 'startup', 'innovation', 'cyber'],
  'Health': ['health', 'medical', 'doctor', 'hospital', 'disease', 'medicine', 'patient', 'treatment', 'vaccine', 'fitness', 'wellness', 'nutrition'],
  'Entertainment': ['movie', 'film', 'music', 'celebrity', 'actor', 'actress', 'singer', 'show', 'concert', 'album', 'hollywood', 'entertainment', 'television'],
  'Business': ['business', 'economy', 'market', 'stock', 'company', 'finance', 'trade', 'investment', 'corporate', 'industry', 'commerce', 'economic'],
  'Science': ['science', 'research', 'study', 'scientist', 'discovery', 'experiment', 'laboratory', 'biology', 'physics', 'chemistry', 'space', 'astronomy'],
  'World': ['international', 'global', 'country', 'nation', 'foreign', 'diplomat', 'war', 'conflict', 'peace', 'united nations', 'refugee'],
  'Education': ['education', 'school', 'university', 'student', 'teacher', 'learning', 'college', 'academic', 'classroom', 'curriculum'],
  'Environment': ['climate', 'environment', 'pollution', 'carbon', 'renewable', 'sustainability', 'conservation', 'wildlife', 'ecosystem', 'global warming']
};

/**
 * Classify using Hugging Face zero-shot classification
 */
async function classifyWithHuggingFace(text) {
  try {
    const apiKey = process.env.HUGGINGFACE_API_KEY;
    
    if (!apiKey) {
      console.warn('Hugging Face API key not configured');
      return null;
    }

    const response = await axios.post(
      `${HUGGINGFACE_API_URL}${CLASSIFICATION_MODEL}`,
      {
        inputs: text,
        parameters: {
          candidate_labels: CATEGORIES,
          multi_label: true
        }
      },
      {
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json'
        },
        timeout: 30000
      }
    );

    if (response.data && response.data.labels && response.data.scores) {
      // Return categories with score > 0.3
      const results = response.data.labels
        .map((label, index) => ({
          category: label,
          score: response.data.scores[index]
        }))
        .filter(item => item.score > 0.3)
        .sort((a, b) => b.score - a.score)
        .slice(0, 3); // Top 3 categories

      return results.map(item => item.category);
    }

    return null;
  } catch (error) {
    console.error('Hugging Face classification error:', error.message);
    return null;
  }
}

/**
 * Rule-based classification using keywords
 */
function ruleBasedClassification(text) {
  const lowerText = text.toLowerCase();
  const scores = {};

  // Calculate scores for each category
  Object.keys(CATEGORY_KEYWORDS).forEach(category => {
    let score = 0;
    CATEGORY_KEYWORDS[category].forEach(keyword => {
      const regex = new RegExp(`\\b${keyword}\\b`, 'gi');
      const matches = lowerText.match(regex);
      if (matches) {
        score += matches.length;
      }
    });
    scores[category] = score;
  });

  // Get categories with scores > 0, sorted by score
  const results = Object.entries(scores)
    .filter(([category, score]) => score > 0)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([category, score]) => category);

  return results.length > 0 ? results : ['World']; // Default to 'World' if no match
}

/**
 * Main classification function
 * Tries Hugging Face API first, falls back to rule-based method
 */
async function classify(text, options = {}) {
  try {
    if (!text || text.length < 50) {
      return ['World'];
    }

    // Limit text length
    const maxChars = 2000;
    const processText = text.length > maxChars ? text.substring(0, maxChars) : text;

    // Try Hugging Face API first
    const apiCategories = await classifyWithHuggingFace(processText);
    
    if (apiCategories && apiCategories.length > 0) {
      return apiCategories;
    }

    // Fallback to rule-based classification
    console.log('Using rule-based classification as fallback');
    return ruleBasedClassification(processText);

  } catch (error) {
    console.error('Classification error:', error);
    // Final fallback
    return ['World'];
  }
}

/**
 * Batch classification for multiple articles
 */
async function classifyBatch(articles) {
  const classifications = await Promise.all(
    articles.map(article => classify(article.title + ' ' + article.content))
  );
  
  return classifications.map((categories, index) => ({
    articleId: articles[index]._id,
    categories
  }));
}

/**
 * Get all available categories
 */
function getCategories() {
  return CATEGORIES;
}

module.exports = {
  classify,
  classifyBatch,
  getCategories,
  ruleBasedClassification
};

