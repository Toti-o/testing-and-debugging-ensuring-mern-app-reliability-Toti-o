// client/src/__tests__/unit/utils/formatters.test.js
import { formatDate, capitalizeFirst } from '../../../utils/formatters';

describe('Formatters', () => {
  test('formatDate should format date correctly', () => {
    const date = new Date('2023-12-25');
    expect(formatDate(date)).toBe('December 25, 2023');
  });

  test('capitalizeFirst should capitalize first letter', () => {
    expect(capitalizeFirst('hello world')).toBe('Hello world');
    expect(capitalizeFirst('test')).toBe('Test');
  });
});