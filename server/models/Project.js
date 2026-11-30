const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  id: { type: String, index: true },
  title: { type: String, required: true },
  name: { type: String },
  category: { type: String },
  tagline: { type: String },
  description: { type: String },
  details: { type: mongoose.Schema.Types.Mixed },
  image: { type: String },
  img: { type: String },
  github: { type: String },
  liveDemo: { type: String },
  technologies: [{ type: String }],
  languages: { type: String },
  featured: { type: Boolean, default: false },
  isShowAllCard: { type: Boolean, default: false },
  status: { type: String },
  year: { type: String },
  screenshots: [{ type: String }],
  features: [{ type: String }],
}, { timestamps: true });

module.exports = mongoose.model('Project', projectSchema);
