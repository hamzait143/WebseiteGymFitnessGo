// backend/models/Course.js
const mongoose = require('mongoose');

const InstructorSchema = new mongoose.Schema({
  name:         { type: String, required: true },
  profile_link: { type: String }, // Optional, für dein Frontend-Routing
  description:  { type: String }
}, { _id: false });

const CourseSchema = new mongoose.Schema({
  name:         { type: String, required: true },
  description:  { type: String },
  schedule:     [String], // z.B. ["Montag: 8:00 Uhr - 9:00 Uhr", ...]
  image:        { type: String },
  instructor:   InstructorSchema, // Nested object für Kursleiter
  requirements: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Course', CourseSchema);
