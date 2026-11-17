const dotenv = require('dotenv');
const path = require('path');

// Load environment variables from .env file if available
dotenv.config({ path: path.resolve(process.cwd(), '.env') });

const environment = {
  port: parseInt(process.env.PORT || '5000', 10),
  nodeEnv: process.env.NODE_ENV || 'development',
  mongoUri: process.env.MONGODB_URI || 'mongodb://localhost:27017/agla_step_ai',
  jwtSecret: process.env.JWT_SECRET || 'dev_jwt_secret_change_in_production',
  aiServiceUrl: process.env.AI_SERVICE_URL || 'http://localhost:8000',
  clientUrl: process.env.CLIENT_URL || 'http://localhost:5173',

  isProduction() {
    return this.nodeEnv === 'production';
  },

  isDevelopment() {
    return this.nodeEnv === 'development';
  },

  isTest() {
    return this.nodeEnv === 'test';
  },

  /**
   * Validate environment configuration based on actual active requirements.
   * Does not unnecessarily block startup if auth is not initialized.
   */
  validate(options = {}) {
    const { requireDatabase = false } = options;

    if (requireDatabase && !this.mongoUri) {
      throw new Error('[Environment Config Error] MONGODB_URI is required when database connectivity is enabled.');
    }

    if (this.isProduction() && (!this.jwtSecret || this.jwtSecret === 'dev_jwt_secret_change_in_production')) {
      console.warn('[SECURITY WARNING] Using default or insecure JWT_SECRET in production environment!');
    }
  },
};

// Initial lightweight validation check (non-blocking)
environment.validate({ requireDatabase: false });

module.exports = environment;
