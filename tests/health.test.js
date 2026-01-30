const request = require('supertest');
const app = require('../src/app');

describe('GET /health', () => {
  it('should return 200 status code', async () => {
    const response = await request(app).get('/health');
    expect(response.status).toBe(200);
  });

  it('should return status: "healthy"', async () => {
    const response = await request(app).get('/health');
    expect(response.body.status).toBe('healthy');
  });

  it('should return a timestamp', async () => {
    const response = await request(app).get('/health');
    expect(response.body.timestamp).toBeDefined();
  });

  it('should return a valid ISO timestamp', async () => {
    const response = await request(app).get('/health');
    const timestamp = response.body.timestamp;
    const parsedDate = new Date(timestamp);
    expect(parsedDate.toISOString()).toBe(timestamp);
  });

  it('should return JSON content type', async () => {
    const response = await request(app).get('/health');
    expect(response.headers['content-type']).toMatch(/application\/json/);
  });
});
