const Education = require('../models/Education');
const { createCrudHandlers } = require('../utils/crudController');

const handlers = createCrudHandlers(
  Education,
  ['institution', 'details', 'score', 'icon', 'color'],
  'Education'
);

exports.getEducation = handlers.getAll;
exports.createEducation = handlers.create;
exports.updateEducation = handlers.update;
exports.deleteEducation = handlers.remove;
