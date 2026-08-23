const mongoose = require('mongoose');
const env = require('./environment');

const connectDatabase = async () => {
  try {
    if (mongoose.connection.readyState >= 1) return;
    const conn = await mongoose.connect(env.mongoUri);
    console.log(`[MongoDB] Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`[MongoDB Error] ${error.message}`);
    // Don't exit process in dev if DB is offline, allow app startup with warning
    if (env.nodeEnv === 'production') {
      process.exit(1);
    }
  }
};

module.exports = connectDatabase;
