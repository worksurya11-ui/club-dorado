const express = require('express');
const router = express.Router();
const adminAuth = require('../middleware/adminMiddleware');
const Promo = require('../models/Promo');
const User = require('../models/User');

router.post('/promo', adminAuth, async (req, res) => {
  try {
    const { code, description, amount, expiresAt, usageLimit } = req.body;
    const promo = new Promo({ code, description, amount, expiresAt, usageLimit });
    await promo.save();
    res.json({ success: true, promo });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.get('/promos', adminAuth, async (req, res) => {
  const promos = await Promo.find().sort({ createdAt: -1 });
  res.json(promos);
});

router.post('/promo/apply', adminAuth, async (req, res) => {
  try {
    const { username, code } = req.body;
    const user = await User.findOne({ username });
    const promo = await Promo.findOne({ code, active: true });
    if (!user) return res.status(404).json({ message: 'User not found' });
    if (!promo) return res.status(404).json({ message: 'Promo not found' });
    if (promo.expiresAt && promo.expiresAt < new Date()) return res.status(400).json({ message: 'Promo expired' });
    if (promo.usageLimit && promo.usedCount >= promo.usageLimit) return res.status(400).json({ message: 'Promo usage limit reached' });
    user.balance += promo.amount;
    user.transactions.unshift({ type: 'promo', amount: promo.amount, balanceAfter: user.balance, meta: { code: promo.code } });
    promo.usedCount += 1;
    await user.save();
    await promo.save();
    res.json({ success: true, user });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.get('/users', adminAuth, async (req, res) => {
  const q = req.query.q || '';
  const users = await User.find(q ? { username: new RegExp(q,'i') } : {}).select('-passwordHash').limit(200);
  res.json(users);
});

router.post('/users/:id/mod', adminAuth, async (req, res) => {
  const { id } = req.params;
  const { action, amount } = req.body;
  const user = await User.findById(id);
  if (!user) return res.status(404).json({ message: 'User not found' });
  if (action === 'ban') { user.settings.banned = true; await user.save(); return res.json({ success: true }); }
  if (action === 'unban') { user.settings.banned = false; await user.save(); return res.json({ success: true }); }
  if (action === 'adjust_balance') {
    const amt = Number(amount) || 0;
    user.balance += amt;
    user.transactions.unshift({ type: 'admin_adjust', amount: amt, balanceAfter: user.balance, meta: { reason: 'admin_adjust' }});
    await user.save();
    return res.json({ success: true, balance: user.balance });
  }
  res.status(400).json({ message: 'Invalid action' });
});

module.exports = router;
