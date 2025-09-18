// models/Quote.js
const mongoose = require('mongoose');

const quoteSchema = new mongoose.Schema({
  mood: {
    type: String,
    enum: ['low', 'normal', 'high'],
    required: true,
  },
  quote: {
    type: String,
    required: true,
  },
});

module.exports = mongoose.model('Quote', quoteSchema);
