const express = require('express');
const router = express.Router();
const adminAuth = require('../middleware/adminAuth');
const { getInternships, createInternship, updateInternship, deleteInternship } = require('../controllers/internshipController');

router.get('/', getInternships);
router.post('/', adminAuth, createInternship);
router.put('/:id', adminAuth, updateInternship);
router.delete('/:id', adminAuth, deleteInternship);

module.exports = router;
