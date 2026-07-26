export const numberOnly = (value: string): boolean => {
  return /^\d+$/.test(value);
}