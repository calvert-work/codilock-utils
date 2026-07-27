import '../../../prototypes/string/isShorterThanOrEqual';

describe('isShorterThanOrEqual prototype test', () => {
  test('should return true for a value shorter than the specified length', () => {
    expect('hi'.isShorterThanOrEqual(5)).toBe(true);
  });

  test('should return true for a value equal to the specified length', () => {
    expect('hello'.isShorterThanOrEqual(5)).toBe(true);
  });

  test('should return false for a value longer than the specified length', () => {
    expect('hello world'.isShorterThanOrEqual(5)).toBe(false);
  });

  test('should return true for an empty string when length is zero', () => {
    expect(''.isShorterThanOrEqual(0)).toBe(true);
  });

  test('should return false for an empty string when length is negative', () => {
    expect(''.isShorterThanOrEqual(-1)).toBe(false);
  });
});
