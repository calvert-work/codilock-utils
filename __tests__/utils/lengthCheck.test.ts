import { lengthCheck } from "../../utils/matchLength";

describe('lengthCheck', () => {
  it('should return true for a value within the specified length range', () => {
    expect(lengthCheck('hello', 3, 5)).toBe(true);
  });

  it('should return false for a value shorter than the minimum length', () => {
    expect(lengthCheck('h', 3, 5)).toBe(false);
  });

  it('should return false for a value longer than the maximum length', () => {
    expect(lengthCheck('hello world', 3, 5)).toBe(false);
  });
});