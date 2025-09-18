// backend/models/Progress.js
const mongoose = require('mongoose');

const ProgressSchema = new mongoose.Schema({
  user:       { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  progressDate: { type: String, required: true }, // Format: "YYYY-MM-DD"
  weight:     { type: Number, required: true },
  bodyFat:    { type: Number },   // Optional
  muscleMass: { type: Number }    // Optional
}, { timestamps: true });

module.exports = mongoose.model('Progress', ProgressSchema);
