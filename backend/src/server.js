const app = require('./app');
const env = require('./config/environment');
const { connectDatabase, disconnectDatabase } = require('./config/database');

let server = null;
let isShuttingDown = false;

const startServer = async () => {
  try {
    // Attempt database connection
    try {
      await connectDatabase();
    } catch (dbErr) {
      if (env.isProduction()) {
        console.error(`[AglaStep Backend] Cannot start server in production without database: ${dbErr.message}`);
        process.exit(1);
      } else {
        console.warn(`[MongoDB Warning] Running in development mode without active MongoDB connection (${dbErr.message}).`);
      }
    }

    server = app.listen(env.port, () => {
      console.log(`[AglaStep Backend] Server running on port ${env.port} (${env.nodeEnv})`);
    });
  } catch (error) {
    console.error(`[AglaStep Backend] Startup failure: ${error.message}`);
    process.exit(1);
  }
};

const gracefulShutdown = async (signal, exitCode = 0) => {
  if (isShuttingDown) {
    return;
  }
  isShuttingDown = true;
  console.log(`\n[AglaStep Backend] ${signal} received. Initiating graceful shutdown...`);

  if (server) {
    server.close(async () => {
      console.log('[AglaStep Backend] HTTP server closed.');
      try {
        await disconnectDatabase();
      } catch (err) {
        console.error('[AglaStep Backend] Error disconnecting database during shutdown:', err.message);
      }
      process.exit(exitCode);
    });

    // Force shutdown after timeout if pending requests hang
    setTimeout(() => {
      console.error('[AglaStep Backend] Forced shutdown due to timeout.');
      process.exit(1);
    }, 10000).unref();
  } else {
    try {
      await disconnectDatabase();
    } catch (err) {
      console.error('[AglaStep Backend] Error disconnecting database during shutdown:', err.message);
    }
    process.exit(exitCode);
  }
};

process.on('SIGTERM', () => gracefulShutdown('SIGTERM', 0));
process.on('SIGINT', () => gracefulShutdown('SIGINT', 0));

process.on('unhandledRejection', (reason) => {
  console.error('[Unhandled Rejection] Unrecoverable asynchronous failure detected:', reason);
  gracefulShutdown('UNHANDLED_REJECTION', 1);
});

process.on('uncaughtException', (error) => {
  console.error('[Uncaught Exception] Critical application error:', error);
  gracefulShutdown('UNCAUGHT_EXCEPTION', 1);
});

if (require.main === module) {
  startServer();
}

module.exports = app;
