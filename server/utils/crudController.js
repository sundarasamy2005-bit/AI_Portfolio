const mongoose = require('mongoose');

const pickFields = (body = {}, allowedFields = []) => {
  const out = {};
  for (const field of allowedFields) {
    if (body[field] !== undefined) out[field] = body[field];
  }
  return out;
};

/**
 * Creates standardized CRUD handlers with field allowlisting,
 * ObjectId validation, Mongoose update validation, and 404 checks.
 */
const createCrudHandlers = (Model, allowedFields, resourceName = 'Record') => ({
  getAll: async (req, res) => {
    try {
      const items = await Model.find();
      res.json(items);
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  },

  create: async (req, res) => {
    try {
      const payload = pickFields(req.body, allowedFields);
      const doc = new Model(payload);
      const saved = await doc.save();
      res.status(201).json(saved);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  },

  update: async (req, res) => {
    try {
      if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return res.status(400).json({ message: `Invalid ${resourceName} ID` });
      }
      const payload = pickFields(req.body, allowedFields);
      const updated = await Model.findByIdAndUpdate(req.params.id, payload, {
        new: true,
        runValidators: true,
      });
      if (!updated) {
        return res.status(404).json({ message: `${resourceName} not found` });
      }
      res.json(updated);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  },

  remove: async (req, res) => {
    try {
      if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return res.status(400).json({ message: `Invalid ${resourceName} ID` });
      }
      const deleted = await Model.findByIdAndDelete(req.params.id);
      if (!deleted) {
        return res.status(404).json({ message: `${resourceName} not found` });
      }
      res.json({ message: `${resourceName} deleted successfully` });
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  },
});

module.exports = { createCrudHandlers, pickFields };
