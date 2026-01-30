const request = require('supertest');
const app = require('../src/app');

describe('GET /greet', () => {
  describe('successful requests', () => {
    it('should return 200 status code with valid name', async () => {
      const response = await request(app).get('/greet?name=John');
      expect(response.status).toBe(200);
    });

    it('should return greeting message with provided name', async () => {
      const response = await request(app).get('/greet?name=John');
      expect(response.body.message).toBe('Hello, John!');
    });

    it('should handle names with spaces', async () => {
      const response = await request(app).get('/greet?name=John%20Doe');
      expect(response.status).toBe(200);
      expect(response.body.message).toBe('Hello, John Doe!');
    });

    it('should return JSON content type', async () => {
      const response = await request(app).get('/greet?name=Test');
      expect(response.headers['content-type']).toMatch(/application\/json/);
    });
  });

  describe('validation errors', () => {
    it('should return 400 when name parameter is missing', async () => {
      const response = await request(app).get('/greet');
      expect(response.status).toBe(400);
    });

    it('should return error message when name is missing', async () => {
      const response = await request(app).get('/greet');
      expect(response.body.error).toBeDefined();
    });

    it('should return 400 when name parameter is empty', async () => {
      const response = await request(app).get('/greet?name=');
      expect(response.status).toBe(400);
    });

    it('should return error message when name is empty', async () => {
      const response = await request(app).get('/greet?name=');
      expect(response.body.error).toBeDefined();
    });

    it('should return 400 when name is only whitespace', async () => {
      const response = await request(app).get('/greet?name=%20%20%20');
      expect(response.status).toBe(400);
    });
  });
});
