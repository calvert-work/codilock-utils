import { validatePassword } from "../../utils/validatePassword";

describe('validatePassword', () => {
  it('should return true for a valid password', () => {
    expect(validatePassword('Password123!')).toBe(true);
  });

  it('should return false for a password that does not meet the requirements', () => {
    expect(validatePassword('password123')).toBe(false);
  });

  it('should return false for an empty string', () => {
    expect(validatePassword('')).toBe(false);
  });
});