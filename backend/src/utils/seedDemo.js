require('dotenv').config();
const connectDB = require('../config/db');
const User = require('../models/User');
const bcrypt = require('bcryptjs');

(async () => {
  await connectDB(process.env.MONGO_URI || 'mongodb://localhost:27017/clubdorado');
  const exists = await User.findOne({ username: 'demo' });
  if (exists) {
    console.log('Demo user exists:', exists.username);
    process.exit(0);
  }
  const passwordHash = await bcrypt.hash('demopass', 10);
  const user = new User({ username: 'demo', passwordHash, balance: 30000 });
  user.transactions.push({ type: 'credit', amount: 30000, balanceAfter: 30000, meta: { reason: 'seed' } });
  await user.save();
  console.log('Demo user created username=demo password=demopass');
  process.exit(0);
})();
