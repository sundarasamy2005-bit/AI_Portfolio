/**
 * Simple admin API key guard.
 * Set ADMIN_API_KEY in server/.env to protect destructive endpoints.
 * Without a proper auth system, this is a minimal deterrent.
 */
const adminAuth = (req, res, next) => {
  const key = req.headers['x-admin-key'];
  const expected = process.env.ADMIN_API_KEY;
  if (!expected) {
    // No key configured — block access with a clear message
    return res.status(503).json({
      message: 'Admin access not configured. Set ADMIN_API_KEY in server environment.'
    });
  }
  if (!key || key !== expected) {
    return res.status(401).json({ message: 'Unauthorized' });
  }
  next();
};

module.exports = adminAuth;
