// server/__tests__/unit/utils/auth.test.js
const { validateEmail, hashPassword } = require('../../../src/utils/auth');

describe('Auth Utilities', () => {
  test('validateEmail should return true for valid emails', () => {
    expect(validateEmail('test@example.com')).toBe(true);
    expect(validateEmail('user.name@domain.co.uk')).toBe(true);
  });

  test('validateEmail should return false for invalid emails', () => {
    expect(validateEmail('invalid-email')).toBe(false);
    expect(validateEmail('@domain.com')).toBe(false);
  });

  test('hashPassword should return a hashed password', async () => {
    const password = 'testPassword123';
    const hashed = await hashPassword(password);
    
    expect(hashed).not.toBe(password);
    expect(hashed).toHaveLength(60); // bcrypt hash length
  });
});