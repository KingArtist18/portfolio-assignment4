const request = require('supertest');
const express = require('express');

const app = express();
app.get('/', (req, res) => res.send('Portfolio backend running'));

describe('GET /', () => {
  it('should return backend running message', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toBe(200);
    expect(res.text).toBe('Portfolio backend running');
  });
});
