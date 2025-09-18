// backend/models/Diet.js
const mongoose = require('mongoose');

const DietSchema = new mongoose.Schema({
  user:            { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  mealDate:        { type: String, required: true },  // YYYY-MM-DD (alternativ: Date)
  mealDescription: { type: String, required: true },
  calories:        { type: Number } // optional, kann auch null sein
}, { timestamps: true });

module.exports = mongoose.model('Diet', DietSchema);
