const mongoose = require('mongoose');

const achievementSchema = new mongoose.Schema({
  name: { type: String, required: true },
  title: { type: String },
  category: { type: String },
  desc: { type: String, required: true },
  certImg: { type: String },
  certName: { type: String },
  workingDetails: { type: String },
  badge: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Achievement', achievementSchema);
