// models/Booking.js
const mongoose = require('mongoose');

const BookingSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  trainer: { type: mongoose.Schema.Types.ObjectId, ref: 'Trainer', required: true },
  bookingDate: { type: String, required: true },
  bookingTime: { type: String, required: true }
});

module.exports = mongoose.model('Booking', BookingSchema);
