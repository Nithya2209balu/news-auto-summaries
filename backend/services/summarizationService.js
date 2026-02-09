const axios = require('axios');

/**
 * Summarization Service
 * Uses Hugging Face API with transformer models for text summarization
 * Supports both extractive and abstractive summarization
 */

const HUGGINGFACE_API_URL = 'https://api-inference.huggingface.co/models/';
const SUMMARIZATION_MODEL = 'facebook/bart-large-cnn'; // You can also use: 't5-base', 'google/pegasus-xsum'

/**
 * Generate summary using Hugging Face API
 */
async function summarizeWithHuggingFace(text) {
  try {
    const apiKey = process.env.HUGGINGFACE_API_KEY;
    
    if (!apiKey) {
      console.warn('Hugging Face API key not configured');
      return null;
    }

    const response = await axios.post(
      `${HUGGINGFACE_API_URL}${SUMMARIZATION_MODEL}`,
      {
        inputs: text,
        parameters: {
          max_length: 150,
          min_length: 50,
          do_sample: false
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

    if (response.data && response.data[0] && response.data[0].summary_text) {
      return response.data[0].summary_text;
    }

    return null;
  } catch (error) {
    console.error('Hugging Face API error:', error.message);
    return null;
  }
}

/**
 * Extractive summarization - select key sentences
 * Simple algorithm: score sentences based on word frequency
 */
function extractiveSummarization(text, sentenceCount = 3) {
  try {
    // Split into sentences
    const sentences = text
      .replace(/([.?!])\s*(?=[A-Z])/g, "$1|")
      .split("|")
      .filter(s => s.trim().length > 20);

    if (sentences.length <= sentenceCount) {
      return sentences.join(' ').trim();
    }

    // Calculate word frequency
    const words = text.toLowerCase()
      .replace(/[^\w\s]/g, '')
      .split(/\s+/)
      .filter(word => word.length > 3);

    const wordFreq = {};
    words.forEach(word => {
      wordFreq[word] = (wordFreq[word] || 0) + 1;
    });

    // Score sentences
    const sentenceScores = sentences.map(sentence => {
      const sentenceWords = sentence.toLowerCase()
        .replace(/[^\w\s]/g, '')
        .split(/\s+/)
        .filter(word => word.length > 3);

      const score = sentenceWords.reduce((sum, word) => {
        return sum + (wordFreq[word] || 0);
      }, 0);

      return { sentence, score };
    });

    // Get top sentences
    const topSentences = sentenceScores
      .sort((a, b) => b.score - a.score)
      .slice(0, sentenceCount)
      .sort((a, b) => sentences.indexOf(a.sentence) - sentences.indexOf(b.sentence))
      .map(item => item.sentence);

    return topSentences.join(' ').trim();
  } catch (error) {
    console.error('Extractive summarization error:', error);
    throw error;
  }
}

/**
 * Main summarization function
 * Tries Hugging Face API first, falls back to extractive method
 */
async function summarize(text, options = {}) {
  try {
    if (!text || text.length < 100) {
      return text;
    }

    // Limit text length for API (max ~1024 tokens for most models)
    const maxChars = 4000;
    const processText = text.length > maxChars ? text.substring(0, maxChars) : text;

    // Try Hugging Face API first
    const apiSummary = await summarizeWithHuggingFace(processText);
    
    if (apiSummary) {
      return apiSummary;
    }

    // Fallback to extractive summarization
    console.log('Using extractive summarization as fallback');
    return extractiveSummarization(processText, options.sentenceCount || 3);

  } catch (error) {
    console.error('Summarization error:', error);
    // Final fallback: return first few sentences
    const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
    return sentences.slice(0, 3).join('. ') + '.';
  }
}

/**
 * Batch summarization for multiple articles
 */
async function summarizeBatch(articles) {
  const summaries = await Promise.all(
    articles.map(article => summarize(article.content))
  );
  
  return summaries.map((summary, index) => ({
    articleId: articles[index]._id,
    summary
  }));
}

module.exports = {
  summarize,
  summarizeBatch,
  extractiveSummarization
};

