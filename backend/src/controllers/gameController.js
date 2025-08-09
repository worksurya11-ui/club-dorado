const User = require('../models/User');
const Promo = require('../models/Promo');

const safeUpdateTransaction = async (userId, change, type, meta={}) => {
  const user = await User.findById(userId);
  if (!user) throw new Error('User not found');
  user.balance += change;
  user.transactions.unshift({ type, amount: change, balanceAfter: user.balance, meta });
  await user.save();
  return user;
};

exports.colorPredictionRound = async (req, res) => {
  try {
    const { betAmount, color, timer } = req.body;
    const user = req.user;
    if (betAmount <= 0) return res.status(400).json({ message: 'Invalid bet' });
    if (user.balance < betAmount) return res.status(400).json({ message: 'Insufficient balance' });

    await safeUpdateTransaction(user._id, -betAmount, 'bet', { game: 'color', color, timer });

    const r = Math.random();
    let outcome, payoutMultiplier;
    if (r < 0.48) { outcome = 'red'; payoutMultiplier = (color === 'red' ? 2 : 0); }
    else if (r < 0.96) { outcome = 'green'; payoutMultiplier = (color === 'green' ? 2 : 0); }
    else { outcome = 'platinum'; payoutMultiplier = (color === 'platinum' ? 9 : 0); }

    let winAmount = 0;
    if (payoutMultiplier > 0) {
      winAmount = betAmount * payoutMultiplier;
      await safeUpdateTransaction(user._id, winAmount, 'win', { game: 'color', outcome, color, timer });
      return res.json({ success: true, outcome, winAmount, balance: (await User.findById(user._id)).balance });
    } else {
      if (outcome === 'platinum') {
        const ret = Math.floor(betAmount * 0.1);
        await safeUpdateTransaction(user._id, ret, 'partial_return', { game: 'color', outcome, color });
        return res.json({ success: false, outcome, returnAmount: ret, balance: (await User.findById(user._id)).balance });
      } else {
        return res.json({ success: false, outcome, returnAmount: 0, balance: (await User.findById(user._id)).balance });
      }
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Game error', error: err.message });
  }
};

exports.aviatorSpin = async (req, res) => {
  try {
    const { betAmount, cashoutMultiplier } = req.body;
    const user = req.user;
    if (!betAmount || betAmount <= 0) return res.status(400).json({ message: 'Invalid bet' });
    if (user.balance < betAmount) return res.status(400).json({ message: 'Insufficient balance' });

    await safeUpdateTransaction(user._id, -betAmount, 'bet', { game: 'aviator' });

    const r = Math.random();
    const MIN = 1.0;
    const crash = Math.max(MIN, Math.min(200, parseFloat((1 / (1 - 0.97 * r)).toFixed(2))));
    const crashMultiplier = Math.round(crash * 100) / 100;

    let result = { crashMultiplier };

    if (cashoutMultiplier && cashoutMultiplier > 0) {
      if (crashMultiplier >= cashoutMultiplier) {
        const payout = Math.floor(betAmount * cashoutMultiplier);
        await safeUpdateTransaction(user._id, payout, 'win', { game: 'aviator', payout, cashoutMultiplier, crashMultiplier });
        result.success = true;
        result.payout = payout;
        result.balance = (await User.findById(user._id)).balance;
      } else {
        result.success = false;
        result.payout = 0;
        result.balance = (await User.findById(user._id)).balance;
      }
    } else {
      result.success = true;
      result.balance = (await User.findById(user._id)).balance;
      result.message = 'Crash generated. Client should handle real-time cashouts (server returns crashMultiplier in this demo).';
    }

    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Aviator error', error: err.message });
  }
};

const SYMBOLS = ['elephant', 'crown', 'rupee', 'lotus', 'diamond'];
const PAYOUT = { diamond: 80, elephant: 50, crown: 30, rupee: 20, lotus: 10 };

exports.slotsSpin = async (req, res) => {
  try {
    const { betAmount } = req.body;
    const user = req.user;
    if (!betAmount || betAmount <= 0) return res.status(400).json({ message: 'Invalid bet' });
    if (user.balance < betAmount) return res.status(400).json({ message: 'Insufficient balance' });

    await safeUpdateTransaction(user._id, -betAmount, 'bet', { game: 'slots' });

    const weights = { elephant: 6, crown: 8, rupee: 12, lotus: 20, diamond: 2 };
    const choices = (count=1) => {
      const out = [];
      for (let i=0;i<count;i++){
        const sum = Object.values(weights).reduce((a,b)=>a+b,0);
        let r = Math.random() * sum;
        for (const s of Object.keys(weights)){
          r -= weights[s];
          if (r <= 0) { out.push(s); break; }
        }
      }
      return out;
    };

    const reels = choices(3);
    let win = 0;
    let winSymbol = null;
    if (reels[0] === reels[1] && reels[1] === reels[2]) {
      const sym = reels[0];
      const mult = PAYOUT[sym] || 0;
      win = betAmount * mult;
      winSymbol = sym;
    } else {
      win = 0;
    }

    let jackpot = false;
    if (winSymbol === 'diamond') jackpot = true;

    if (win > 0) {
      await safeUpdateTransaction(user._id, win, 'win', { game: 'slots', reels, win, winSymbol });
    }

    res.json({
      reels,
      win,
      winSymbol,
      jackpot,
      balance: (await User.findById(user._id)).balance
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Slots error', error: err.message });
  }
};
