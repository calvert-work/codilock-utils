/**
 * Minimum 8 characters
 * At least one uppercase letter
 * At least one lowercase letter
 * At least one digit
 * At least one special character from
 * Unlimited maximum length
 */

export const isValidPassword = (password: string): boolean => {
  const passwordRegex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[!@#$%^&*?()+=_-])[A-Za-z\d!@#$%^&*?()+=_-]{8,}$/;
  return passwordRegex.test(password);
}