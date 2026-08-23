const request = require('supertest');
const app = require('../../src/app');

describe('Backend Health Check Endpoint', () => {
  it('GET /api/v1/health should return status ok and service name', async () => {
    const res = await request(app).get('/api/v1/health');
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({
      status: 'ok',
      service: 'agla-step-ai-backend',
    });
  });
});
