import { numberOnly } from "../../utils/numberOnly";

describe('numberOnly', () => {
  it('should return true for a string containing only numbers', () => {
    expect(numberOnly('123456')).toBe(true);
  });

  it('should return false for a string containing non-numeric characters', () => {
    expect(numberOnly('123abc')).toBe(false);
  });

  it('should return false for an empty string', () => {
    expect(numberOnly('')).toBe(false);
  });
});