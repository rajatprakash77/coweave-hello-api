const request = require('supertest');
const express = require('express');
const app = require('../src/app');
const { errorHandler } = require('../src/app');

describe('Error handling', () => {
  describe('404 Not Found', () => {
    it('should return 404 for unknown routes', async () => {
      const response = await request(app).get('/unknown-route');
      expect(response.status).toBe(404);
    });

    it('should return error message for unknown routes', async () => {
      const response = await request(app).get('/unknown-route');
      expect(response.body.error).toBeDefined();
    });

    it('should return 404 for POST to unknown route', async () => {
      const response = await request(app).post('/unknown-route');
      expect(response.status).toBe(404);
    });

    it('should return JSON content type for 404 errors', async () => {
      const response = await request(app).get('/unknown-route');
      expect(response.headers['content-type']).toMatch(/application\/json/);
    });
  });

  describe('500 Internal Server Error', () => {
    let testApp;

    beforeAll(() => {
      testApp = express();
      testApp.get('/test-error', (req, res, next) => {
        next(new Error('Test error'));
      });
      testApp.use(errorHandler);
    });

    it('should return 500 for internal errors', async () => {
      const response = await request(testApp).get('/test-error');
      expect(response.status).toBe(500);
    });

    it('should return error message for internal errors', async () => {
      const response = await request(testApp).get('/test-error');
      expect(response.body.error).toBe('Internal Server Error');
    });

    it('should return JSON content type for 500 errors', async () => {
      const response = await request(testApp).get('/test-error');
      expect(response.headers['content-type']).toMatch(/application\/json/);
    });
  });
});
