module.exports = (req, res, next) => {
  const adminKey = req.headers['x-admin-key'] || '';
  if (!process.env.ADMIN_KEY) return res.status(500).json({ message: 'Admin not configured' });
  if (adminKey !== process.env.ADMIN_KEY) return res.status(403).json({ message: 'Forbidden - admin key invalid' });
  next();
};
