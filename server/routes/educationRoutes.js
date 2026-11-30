const express = require('express');
const router = express.Router();
const adminAuth = require('../middleware/adminAuth');
const { getEducation, createEducation, updateEducation, deleteEducation } = require('../controllers/educationController');

router.get('/', getEducation);
router.post('/', adminAuth, createEducation);
router.put('/:id', adminAuth, updateEducation);
router.delete('/:id', adminAuth, deleteEducation);

module.exports = router;
