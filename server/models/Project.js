const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  name: { type: String },
  category: { type: String },
  description: { type: String },
  details: { type: String },
  image: { type: String },
  img: { type: String },
  github: { type: String },
  liveDemo: { type: String },
  technologies: [{ type: String }],
  languages: { type: String },
  featured: { type: Boolean, default: false },
  status: { type: String },
  year: { type: String },
  screenshots: [{ type: String }],
  features: [{ type: String }]
}, { timestamps: true });

module.exports = mongoose.model('Project', projectSchema);
