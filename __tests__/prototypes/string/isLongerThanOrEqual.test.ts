import '../../../prototypes/string/isLongerThanOrEqual';

describe('isLongerThanOrEqual prototype test', () => {
  test('should return true for a value longer than the specified length', () => {
    expect('hello'.isLongerThanOrEqual(3)).toBe(true);
  });

  test('should return true for a value equal to the specified length', () => {
    expect('hello'.isLongerThanOrEqual(5)).toBe(true);
  });

  test('should return false for a value shorter than the specified length', () => {
    expect('hi'.isLongerThanOrEqual(5)).toBe(false);
  });

  test('should return true for an empty string when length is zero', () => {
    expect(''.isLongerThanOrEqual(0)).toBe(true);
  });

  test('should return false for an empty string when length is positive', () => {
    expect(''.isLongerThanOrEqual(1)).toBe(false);
  });
});
