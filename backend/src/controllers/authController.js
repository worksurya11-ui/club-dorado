const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const JWT_SECRET = process.env.JWT_SECRET;

exports.register = async (req, res) => {
  const { username, password, phone } = req.body;
  if (!username || !password) return res.status(400).json({ message: 'Missing fields' });
  try {
    const existing = await User.findOne({ $or: [{ username }, { phone }] });
    if (existing) return res.status(400).json({ message: 'User exists' });
    const passwordHash = await bcrypt.hash(password, 10);
    const user = new User({ username, phone, passwordHash, balance: 30000 });
    user.transactions.push({ type: 'credit', amount: 30000, balanceAfter: 30000, meta: { reason: 'demo_start' } });
    await user.save();
    const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: '30d' });
    res.json({ token, user: { username: user.username, balance: user.balance, settings: user.settings } });
  } catch (err) {
    res.status(500).json({ message: 'Register error', error: err.message });
  }
};

exports.login = async (req, res) => {
  const { usernameOrPhone, password } = req.body;
  try {
    const user = await User.findOne({ $or: [{ username: usernameOrPhone }, { phone: usernameOrPhone }] });
    if (!user) return res.status(400).json({ message: 'Invalid credentials' });
    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) return res.status(400).json({ message: 'Invalid credentials' });
    const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: '30d' });
    res.json({ token, user: { username: user.username, balance: user.balance, settings: user.settings, vip: user.vip } });
  } catch (err) {
    res.status(500).json({ message: 'Login error', error: err.message });
  }
};

exports.requestOtp = async (req, res) => {
  const { phone } = req.body;
  res.json({ success: true, otp: '123456', message: 'Mock OTP sent (use 123456 for demo)' });
};

exports.verifyOtp = async (req, res) => {
  const { phone, otp } = req.body;
  if (otp === '123456') {
    let user = await User.findOne({ phone });
    if (!user) {
      user = new User({ username: `user${Date.now()%1000}`, phone, passwordHash: await bcrypt.hash('demoPass',10) });
      user.transactions.push({ type: 'credit', amount: 30000, balanceAfter: 30000, meta: { reason: 'otp_demo' } });
      user.balance = 30000;
      await user.save();
    }
    const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: '30d' });
    return res.json({ token, user: { username: user.username, balance: user.balance } });
  }
  res.status(400).json({ message: 'Invalid OTP in demo' });
};
