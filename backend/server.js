const express = require('express');
const cors = require('cors');
require('dotenv').config();
const GroqClient = require('./utils/groqClient');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize Groq client
const groqClient = new GroqClient();

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'LeetCode AI Assistant backend is running' });
});

// Get hint endpoint
app.post('/api/hint', async (req, res) => {
  try {
    const { title, description } = req.body;

    if (!title || !description) {
      return res.status(400).json({ error: 'Title and description are required' });
    }

    const hint = await groqClient.getHint(title, description);
    res.json({ hint });
  } catch (error) {
    console.error('Error getting hint:', error);
    res.status(500).json({ error: error.message || 'Failed to get hint' });
  }
});

// Explain solution endpoint
app.post('/api/explain', async (req, res) => {
  try {
    const { title, description, code } = req.body;

    if (!title || !description) {
      return res.status(400).json({ error: 'Title and description are required' });
    }

    const explanation = await groqClient.explainSolution(
      title,
      description,
      code || 'No code provided'
    );
    res.json({ explanation });
  } catch (error) {
    console.error('Error explaining solution:', error);
    res.status(500).json({ error: error.message || 'Failed to explain solution' });
  }
});

// Optimize code endpoint
app.post('/api/optimize', async (req, res) => {
  try {
    const { title, description, code } = req.body;

    if (!title || !description || !code) {
      return res.status(400).json({ error: 'Title, description, and code are required' });
    }

    const optimized = await groqClient.optimizeCode(title, description, code);
    res.json({ optimized });
  } catch (error) {
    console.error('Error optimizing code:', error);
    res.status(500).json({ error: error.message || 'Failed to optimize code' });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 LeetCode AI Assistant backend running on http://localhost:${PORT}`);
  console.log(`📝 Make sure to set GROQ_API_KEY in your .env file`);
});

