const Internship = require('../models/Internship');
const { createCrudHandlers } = require('../utils/crudController');

const handlers = createCrudHandlers(
  Internship,
  ['role', 'title', 'company', 'duration', 'location', 'technologies', 'certificateUrl', 'certImg'],
  'Internship'
);

exports.getInternships = handlers.getAll;
exports.createInternship = handlers.create;
exports.updateInternship = handlers.update;
exports.deleteInternship = handlers.remove;
