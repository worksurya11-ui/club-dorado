const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
  type: { type: String }, // 'bet','win','bonus','vip','promo'
  amount: { type: Number },
  balanceAfter: { type: Number },
  meta: { type: Object },
  createdAt: { type: Date, default: Date.now }
});

const userSchema = new mongoose.Schema({
  username: { type: String, unique: true },
  phone: { type: String, unique: true, sparse: true },
  passwordHash: { type: String, required: true },
  balance: { type: Number, default: 30000 },
  transactions: [transactionSchema],
  vip: {
    level: { type: String, enum: ['none','monthly','yearly'], default: 'none' },
    expiry: { type: Date }
  },
  settings: {
    language: { type: String, default: 'en' },
    sound: { type: Boolean, default: true }
  },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', userSchema);
