import '../../../prototypes/string/isShorterThan';

describe('isShorterThan prototype test', () => {
  test('should return true for a value shorter than the specified length', () => {
    expect('hi'.isShorterThan(5)).toBe(true);
  });

  test('should return false for a value equal to the specified length', () => {
    expect('hello'.isShorterThan(5)).toBe(false);
  });

  test('should return false for a value longer than the specified length', () => {
    expect('hello world'.isShorterThan(5)).toBe(false);
  });

  test('should return true for an empty string when length is positive', () => {
    expect(''.isShorterThan(1)).toBe(true);
  });

  test('should return false for an empty string when length is zero', () => {
    expect(''.isShorterThan(0)).toBe(false);
  });
});
