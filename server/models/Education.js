const mongoose = require('mongoose');

const educationSchema = new mongoose.Schema({
  institution: { type: String, required: true },
  details: { type: String },
  score: { type: String },
  icon: { type: String },
  color: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Education', educationSchema);
