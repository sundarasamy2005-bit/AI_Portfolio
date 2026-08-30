const mongoose = require('mongoose');

const skillItemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  icon: { type: String, required: true },
  level: { type: Number, required: true },
  color: { type: String, required: true }
}, { _id: false });

const skillCategorySchema = new mongoose.Schema({
  categoryId: { type: String, required: true },
  title: { type: String, required: true },
  iconKey: { type: String, required: true },
  skills: [skillItemSchema]
}, { timestamps: true });

module.exports = mongoose.model('Skill', skillCategorySchema);
