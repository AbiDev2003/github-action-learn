const request = require('supertest');
const { describe, it, expect } = require('@jest/globals');
const app = require('./app');

describe('GET /', () => {
  it(`should return 'Works on my machine.'`, async () => {
    const res = await request(app).get('/').expect(200);

    expect(res.text).toBe('Works on my machine.');
  });
});

describe('GET /health', () => {
  it('should return status ok', async () => {
    const res = await request(app).get('/health').expect(200);

    expect(res.body).toEqual({ status: 'ok' });
  });
});
