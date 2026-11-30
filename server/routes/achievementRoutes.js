const express = require('express');
const router = express.Router();
const adminAuth = require('../middleware/adminAuth');
const { getAchievements, createAchievement, updateAchievement, deleteAchievement } = require('../controllers/achievementController');

router.get('/', getAchievements);
router.post('/', adminAuth, createAchievement);
router.put('/:id', adminAuth, updateAchievement);
router.delete('/:id', adminAuth, deleteAchievement);

module.exports = router;
