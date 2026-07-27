/**
 * 
 * Exactly one @
 * Local part contains only letters, numbers, ., _, %, +, -
 * Local part does not start with .
 * Local part does not end with .
 * Local part does not contain consecutive dots
 * Domain is a valid hostname
 * Domain contains at least one .
 * TLD is at least 2 alphabetic characters
 * 
 */
export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^(?!\.)(?!.*\.\.)([A-Za-z0-9._%+-]+)(?<!\.)@(?:[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?\.)+[A-Za-z]{2,}$/;
  return emailRegex.test(email);
}
