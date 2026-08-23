const app = require('./app');
const env = require('./config/environment');
const connectDatabase = require('./config/database');

const startServer = async () => {
  await connectDatabase();
  app.listen(env.port, () => {
    console.log(`[AglaStep Backend] Server running on port ${env.port} (${env.nodeEnv})`);
  });
};

if (require.main === module) {
  startServer();
}

module.exports = app;
