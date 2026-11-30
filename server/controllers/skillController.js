const Skill = require('../models/Skill');
const { createCrudHandlers } = require('../utils/crudController');

const handlers = createCrudHandlers(
  Skill,
  ['categoryId', 'title', 'iconKey', 'skills'],
  'Skill'
);

exports.getSkills = handlers.getAll;
exports.createSkill = handlers.create;
exports.updateSkill = handlers.update;
exports.deleteSkill = handlers.remove;
