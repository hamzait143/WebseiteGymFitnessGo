const mongoose = require('mongoose');

const TrainerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  expertise: { type: String },
  bio: { type: String },
  available_times: { type: String },
  profile_pic: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Trainer', TrainerSchema);
