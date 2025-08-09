const mongoose = require('mongoose');

const promoSchema = new mongoose.Schema({
  code: { type: String, unique: true },
  description: String,
  amount: { type: Number, default: 0 },
  active: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
  expiresAt: Date,
  usageLimit: Number,
  usedCount: { type: Number, default: 0 }
});

module.exports = mongoose.model('Promo', promoSchema);
