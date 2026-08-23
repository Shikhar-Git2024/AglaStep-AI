const dotenv = require('dotenv');
dotenv.config();

const environment = {
  port: process.env.PORT || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  mongoUri: process.env.MONGODB_URI || 'mongodb://localhost:27017/agla_step_ai',
  jwtSecret: process.env.JWT_SECRET || 'dev_jwt_secret',
  aiServiceUrl: process.env.AI_SERVICE_URL || 'http://localhost:8000',
  clientUrl: process.env.CLIENT_URL || 'http://localhost:5173',
};

module.exports = environment;
