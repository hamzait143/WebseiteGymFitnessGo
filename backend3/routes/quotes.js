// routes/quotes.js
const express = require('express');
const router = express.Router();
const Quote = require('../models/Quote');

// POST /api/quotes
router.post('/', async (req, res) => {
  try {
    const { mood, quote } = req.body;
    const newQuote = new Quote({ mood, quote });
    await newQuote.save();
    res.status(201).json({ message: 'Quote saved successfully', quote: newQuote });
  } catch (err) {
    console.error('Error saving quote:', err.message);
    res.status(500).json({ error: 'Failed to save quote' });
  }
});

// GET /api/quotes?mood=low|normal|high
router.get('/', async (req, res) => {
  try {
    const mood = req.query.mood || 'normal';
    const quotes = await Quote.find({ mood });
    if (quotes.length === 0) return res.json({ quote: 'Stay motivated!' });

    const random = quotes[Math.floor(Math.random() * quotes.length)];
    res.json(random);
  } catch (err) {
    console.error('Error fetching quotes:', err.message);
    res.status(500).json({ error: 'Failed to fetch quotes' });
  }
});

module.exports = router;
