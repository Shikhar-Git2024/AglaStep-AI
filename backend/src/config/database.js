const mongoose = require('mongoose');
const env = require('./environment');

let isListenersAttached = false;

const attachEventListeners = () => {
  if (isListenersAttached) return;

  mongoose.connection.on('connected', () => {
    console.log(`[MongoDB] Connected: ${mongoose.connection.host}`);
  });

  mongoose.connection.on('error', (err) => {
    console.error(`[MongoDB Connection Error] ${err.message}`);
  });

  mongoose.connection.on('disconnected', () => {
    console.warn('[MongoDB] Disconnected from database');
  });

  isListenersAttached = true;
};

/**
 * Centralized MongoDB connection management using Mongoose.
 * Avoids duplicate connections and validates MONGODB_URI when invoked.
 * Reports connection failures by throwing errors; does not call process.exit().
 */
const connectDatabase = async () => {
  // Validate database URI when connection is requested
  env.validate({ requireDatabase: true });

  // If already connected or connecting, return current connection
  if (mongoose.connection.readyState === 1 || mongoose.connection.readyState === 2) {
    return mongoose.connection;
  }

  attachEventListeners();

  try {
    const conn = await mongoose.connect(env.mongoUri);
    return conn;
  } catch (error) {
    // Throw connection error directly so the caller (server.js) can decide lifecycle behavior
    throw error;
  }
};

/**
 * Reusable clean database disconnection helper.
 * Safe and idempotent: if already disconnected, completes without throwing.
 */
const disconnectDatabase = async () => {
  if (mongoose.connection.readyState === 0) {
    return;
  }

  try {
    await mongoose.disconnect();
    console.log('[MongoDB] Connection closed cleanly');
  } catch (error) {
    console.error(`[MongoDB Disconnect Error] ${error.message}`);
    throw error;
  }
};

module.exports = {
  connectDatabase,
  disconnectDatabase,
};
