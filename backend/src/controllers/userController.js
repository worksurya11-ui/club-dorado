const User = require('../models/User');

exports.getMe = async (req, res) => {
  const user = req.user;
  res.json({ username: user.username, balance: user.balance, transactions: user.transactions.slice(0,50), settings: user.settings, vip: user.vip });
};

exports.claimDaily = async (req, res) => {
  try {
    const user = req.user;
    user.balance += 500;
    user.transactions.unshift({ type: 'bonus', amount: 500, balanceAfter: user.balance, meta: { reason: 'daily_bonus' } });
    await user.save();
    res.json({ success: true, balance: user.balance });
  } catch (err) {
    res.status(500).json({ message: 'Error', error: err.message });
  }
};
