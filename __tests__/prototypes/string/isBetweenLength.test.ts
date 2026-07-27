import '../../../prototypes/string/isBetweenLength';

describe('isBetweenLength prototype test', () => {
  test('should return true for a value within the specified length range', () => {
    expect('hello'.isBetweenLength(3, 5)).toBe(true);
  });

  test('should return true for a value equal to the minimum length', () => {
    expect('hello'.isBetweenLength(5, 10)).toBe(true);
  });

  test('should return true for a value equal to the maximum length', () => {
    expect('hello'.isBetweenLength(1, 5)).toBe(true);
  });

  test('should return false for a value shorter than the minimum length', () => {
    expect('hi'.isBetweenLength(3, 5)).toBe(false);
  });

  test('should return false for a value longer than the maximum length', () => {
    expect('hello world'.isBetweenLength(1, 5)).toBe(false);
  });

  test('should return true for an empty string within the range', () => {
    expect(''.isBetweenLength(0, 5)).toBe(true);
  });
});
