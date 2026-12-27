const request = require('supertest');
const app = require('./app');

describe('POST /stock', () => {
  // 1. Valid case
  test('should return remaining stock for valid input', async () => {
    const res = await request(app)
      .post('/stock')
      .send({ quantity: 100, sold: 35 });

    expect(res.statusCode).toBe(500);
    expect(res.body).toEqual({ remaining: 65 });
  });

  // 2. Invalid case (sold exceeds quantity)
  test('should return 400 when sold exceeds quantity', async () => {
    const res = await request(app)
      .post('/stock')
      .send({ quantity: 20, sold: 50 });

    expect(res.statusCode).toBe(400);
    expect(res.body).toHaveProperty('error');
  });
});