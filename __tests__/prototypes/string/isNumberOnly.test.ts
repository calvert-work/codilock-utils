import '../../../prototypes/string/isNumberOnly';

describe('isNumberOnly prototype test', () => {
  test('should return true for a string containing only numbers', () => {
    expect('123456'.isNumberOnly()).toBe(true);
  });

  test('should return false for a string containing non-numeric characters', () => {
    expect('123abc'.isNumberOnly()).toBe(false);
  });

  test('should return false for an empty string', () => {
    expect(''.isNumberOnly()).toBe(false);
  });
});