const Message = require('../models/Message');
const { sendContactNotification } = require('../utils/mailer');

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

exports.getMessages = async (req, res) => {
  try {
    const data = await Message.find();
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.createMessage = async (req, res) => {
  const name = typeof req.body.name === 'string' ? req.body.name.trim() : '';
  const email = typeof req.body.email === 'string' ? req.body.email.trim() : '';
  const phone = typeof req.body.phone === 'string' ? req.body.phone.trim() : '';
  const subject = typeof req.body.subject === 'string' ? req.body.subject.trim() : '';
  const message = typeof req.body.message === 'string' ? req.body.message.trim() : '';

  if (!name || name.length > 120) {
    return res.status(400).json({ message: 'Valid name is required (1-120 characters).' });
  }
  if (!email || !EMAIL_RE.test(email) || email.length > 180) {
    return res.status(400).json({ message: 'Valid email address is required.' });
  }
  if (!message || message.length > 5000) {
    return res.status(400).json({ message: 'Message is required (1-5000 characters).' });
  }

  const item = new Message({
    name,
    email,
    phone: phone.slice(0, 40),
    subject: subject.slice(0, 200),
    message,
  });

  try {
    const newItem = await item.save();

    // Trigger Gmail notification without blocking/failing the saved contact response
    const mailResult = await sendContactNotification({
      name,
      email,
      phone: phone.slice(0, 40),
      subject: subject.slice(0, 200),
      message,
    });

    res.status(201).json({
      ...newItem.toObject(),
      emailNotified: Boolean(mailResult.sent),
    });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.updateMessage = async (req, res) => {
  try {
    const allowed = {};
    if (typeof req.body.subject === 'string') allowed.subject = req.body.subject.trim().slice(0, 200);
    if (typeof req.body.message === 'string') allowed.message = req.body.message.trim().slice(0, 5000);
    if (typeof req.body.read === 'boolean') allowed.read = req.body.read;

    const item = await Message.findByIdAndUpdate(req.params.id, allowed, {
      new: true,
      runValidators: true,
    });
    if (!item) {
      return res.status(404).json({ message: 'Message not found' });
    }
    res.json(item);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.deleteMessage = async (req, res) => {
  try {
    const deleted = await Message.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'Message not found' });
    }
    res.json({ message: 'Deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
