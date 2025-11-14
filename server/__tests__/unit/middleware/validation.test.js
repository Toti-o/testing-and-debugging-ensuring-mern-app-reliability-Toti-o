// server/__tests__/unit/middleware/validation.test.js
const { validateUserInput } = require('../../../src/middleware/validation');

describe('User Input Validation', () => {
  test('should pass validation for valid user data', () => {
    const validUser = {
      name: 'John Doe',
      email: 'john@example.com',
      password: 'Password123'
    };

    const validation = validateUserInput(validUser);
    expect(validation.isValid).toBe(true);
    expect(validation.errors).toHaveLength(0);
  });

  test('should fail validation for invalid email', () => {
    const invalidUser = {
      name: 'John Doe',
      email: 'invalid-email',
      password: 'Password123'
    };

    const validation = validateUserInput(invalidUser);
    expect(validation.isValid).toBe(false);
    expect(validation.errors).toContain('Invalid email format');
  });
});