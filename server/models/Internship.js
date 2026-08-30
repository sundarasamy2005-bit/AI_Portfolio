const mongoose = require('mongoose');

const internshipSchema = new mongoose.Schema({
  role: { type: String, required: true },
  title: { type: String },
  company: { type: String, required: true },
  duration: { type: String },
  location: { type: String },
  technologies: [{ type: String }],
  certificateUrl: { type: String },
  certImg: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Internship', internshipSchema);
