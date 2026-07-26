import { validateEmail } from "../../utils/validateEmail";

describe('validateEmail', () => {
  it('should return true for a valid email address', () => {
    expect(validateEmail('test@example.com')).toBe(true);
  });

  it('should return false for an invalid email address', () => {
    expect(validateEmail('test@example')).toBe(false);
  });

  it('should return false for an empty string', () => {
    expect(validateEmail('')).toBe(false);
  });
});