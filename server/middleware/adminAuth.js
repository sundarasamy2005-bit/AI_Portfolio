const crypto = require('crypto');

/**
 * Constant-time admin API key guard.
 * Set ADMIN_API_KEY in server/.env to protect write/destructive endpoints.
 */
const adminAuth = (req, res, next) => {
  const key = req.headers['x-admin-key'];
  const expected = process.env.ADMIN_API_KEY;

  if (!expected) {
    return res.status(503).json({
      message: 'Admin access not configured. Set ADMIN_API_KEY in server environment.',
    });
  }

  if (typeof key !== 'string' || key.length === 0) {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  const keyBuf = Buffer.from(key, 'utf8');
  const expectedBuf = Buffer.from(expected, 'utf8');

  if (keyBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(keyBuf, expectedBuf)) {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  next();
};

module.exports = adminAuth;
