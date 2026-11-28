const express = require('express');
const router = express.Router();
const adminAuth = require('../middleware/adminAuth');
const { getMessages, createMessage, updateMessage, deleteMessage } = require('../controllers/messageController');

// Public: anyone can submit a contact message
router.post('/', createMessage);

// Admin-only: require X-Admin-Key header
router.get('/', adminAuth, getMessages);
router.put('/:id', adminAuth, updateMessage);
router.delete('/:id', adminAuth, deleteMessage);

module.exports = router;
