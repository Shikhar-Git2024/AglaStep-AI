const request = require('supertest');
const express = require('express');
const mongoose = require('mongoose');
const app = require('../../src/app');
const env = require('../../src/config/environment');
const { disconnectDatabase } = require('../../src/config/database');
const asyncHandler = require('../../src/utils/asyncHandler');
const errorHandler = require('../../src/middleware/errorMiddleware');
const notFoundHandler = require('../../src/middleware/notFoundMiddleware');

describe('Backend Foundation Endpoints & Middleware', () => {
  it('GET /api/v1/health should return 200 OK and service status', async () => {
    const res = await request(app).get('/api/v1/health');
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({
      status: 'ok',
      service: 'agla-step-ai-backend',
    });
  });

  it('GET /api/v1/nonexistent-route should return 404 Not Found', async () => {
    const res = await request(app).get('/api/v1/nonexistent-route');
    expect(res.statusCode).toEqual(404);
    expect(res.body.status).toEqual('error');
    expect(res.body.message).toContain('Resource not found');
  });

  it('POST with malformed JSON body should return 400 Bad Request with standardized error', async () => {
    const res = await request(app)
      .post('/api/v1/auth/login')
      .set('Content-Type', 'application/json')
      .send('{"email": "test@example.com", "password": '); // Malformed JSON

    expect(res.statusCode).toEqual(400);
    expect(res.body.status).toEqual('error');
    expect(res.body.message).toEqual('Invalid JSON payload received');
  });
});

describe('Centralized Error Handling & Async Middleware Unit Tests', () => {
  let testApp;

  beforeEach(() => {
    testApp = express();
    testApp.use(express.json());
  });

  it('Centralized error handler should format Mongoose CastError as 400 Bad Request', async () => {
    testApp.get('/test-cast-error', (req, res, next) => {
      const castErr = new Error('Cast error simulation');
      castErr.name = 'CastError';
      castErr.value = 'invalid-id-123';
      next(castErr);
    });
    testApp.use(notFoundHandler);
    testApp.use(errorHandler);

    const res = await request(testApp).get('/test-cast-error');
    expect(res.statusCode).toEqual(400);
    expect(res.body.status).toEqual('error');
    expect(res.body.message).toEqual('Invalid resource ID: invalid-id-123');
  });

  it('Centralized error handler should format Mongoose ValidationError as 400 Bad Request', async () => {
    testApp.get('/test-validation-error', (req, res, next) => {
      const valErr = new Error('Validation failed');
      valErr.name = 'ValidationError';
      valErr.errors = {
        email: { message: 'Email is required' },
        name: { message: 'Name is required' },
      };
      next(valErr);
    });
    testApp.use(notFoundHandler);
    testApp.use(errorHandler);

    const res = await request(testApp).get('/test-validation-error');
    expect(res.statusCode).toEqual(400);
    expect(res.body.status).toEqual('error');
    expect(res.body.message).toContain('Email is required');
    expect(res.body.message).toContain('Name is required');
  });

  it('Centralized error handler should format Mongoose duplicate key error (code 11000) as 400 Bad Request', async () => {
    testApp.get('/test-duplicate-key-error', (req, res, next) => {
      const dupErr = new Error('Duplicate key error simulation');
      dupErr.code = 11000;
      dupErr.keyValue = { email: 'duplicate@example.com' };
      next(dupErr);
    });
    testApp.use(notFoundHandler);
    testApp.use(errorHandler);

    const res = await request(testApp).get('/test-duplicate-key-error');
    expect(res.statusCode).toEqual(400);
    expect(res.body.status).toEqual('error');
    expect(res.body.message).toContain("Duplicate field value entered for 'email'");
  });

  it('asyncHandler should catch rejected promises and forward to centralized error handler', async () => {
    testApp.get(
      '/test-async-error',
      asyncHandler(async () => {
        throw new Error('Async failure simulation');
      })
    );
    testApp.use(notFoundHandler);
    testApp.use(errorHandler);

    const res = await request(testApp).get('/test-async-error');
    expect(res.statusCode).toEqual(500);
    expect(res.body.status).toEqual('error');
    expect(res.body.message).toEqual('Async failure simulation');
  });

  it('Production mode error response should not expose stack traces', async () => {
    const originalNodeEnv = env.nodeEnv;
    env.nodeEnv = 'production';

    testApp.get('/test-prod-error', (req, res, next) => {
      next(new Error('Sensitive internal database error details'));
    });
    testApp.use(notFoundHandler);
    testApp.use(errorHandler);

    const res = await request(testApp).get('/test-prod-error');
    expect(res.statusCode).toEqual(500);
    expect(res.body.status).toEqual('error');
    expect(res.body.message).toEqual('Sensitive internal database error details');
    expect(res.body.stack).toBeUndefined();

    env.nodeEnv = originalNodeEnv;
  });
});

describe('Database Disconnect Idempotency Tests', () => {
  it('disconnectDatabase() should complete safely when database is already disconnected', async () => {
    // Ensure disconnected state
    expect(mongoose.connection.readyState).toBe(0);

    // Call disconnectDatabase on already-disconnected connection
    await expect(disconnectDatabase()).resolves.toBeUndefined();
  });
});
