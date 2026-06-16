beforeAll(() => {
  process.env.JWT_SECRET = process.env.JWT_SECRET || 'test-secret';
  process.env.MONGODB_URL = process.env.MONGODB_URL || 'mongodb://localhost:27017';
});

describe('token util', () => {
  it('signs and verifies a round-trip token', () => {
    const { signToken, verifyToken } = require('../src/utils/token');
    const token = signToken({ _id: '507f1f77bcf86cd799439011', email: 'a@b.com' });
    const payload = verifyToken(token);
    expect(payload.sub).toBe('507f1f77bcf86cd799439011');
    expect(payload.email).toBe('a@b.com');
  });

  it('rejects a tampered token', () => {
    const { verifyToken } = require('../src/utils/token');
    expect(() => verifyToken('not.a.jwt')).toThrow();
  });
});
