const Achievement = require('../models/Achievement');
const { createCrudHandlers } = require('../utils/crudController');

const handlers = createCrudHandlers(
  Achievement,
  ['name', 'title', 'category', 'desc', 'certImg', 'certName', 'workingDetails', 'badge'],
  'Achievement'
);

exports.getAchievements = handlers.getAll;
exports.createAchievement = handlers.create;
exports.updateAchievement = handlers.update;
exports.deleteAchievement = handlers.remove;
