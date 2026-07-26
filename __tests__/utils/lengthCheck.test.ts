import { matchLength } from "../../utils/matchLength";

describe('matchLength', () => {
  it('should return true for a value within the specified length range', () => {
    expect(matchLength('hello', 3, 5)).toBe(true);
  });

  it('should return false for a value shorter than the minimum length', () => {
    expect(matchLength('h', 3, 5)).toBe(false);
  });

  it('should return false for a value longer than the maximum length', () => {
    expect(matchLength('hello world', 3, 5)).toBe(false);
  });
});