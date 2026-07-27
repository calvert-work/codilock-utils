import '../../../prototypes/string/isLongerThan';

describe('isLongerThan prototype test', () => {
  test('should return true for a value longer than the specified length', () => {
    expect('hello'.isLongerThan(3)).toBe(true);
  });

  test('should return false for a value equal to the specified length', () => {
    expect('hello'.isLongerThan(5)).toBe(false);
  });

  test('should return false for a value shorter than the specified length', () => {
    expect('hi'.isLongerThan(5)).toBe(false);
  });

  test('should return true for an empty string when length is negative', () => {
    expect(''.isLongerThan(-1)).toBe(true);
  });

  test('should return false for an empty string when length is zero', () => {
    expect(''.isLongerThan(0)).toBe(false);
  });
});
