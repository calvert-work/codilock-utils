
export const isBetweenLength = (value: string, minLength: number, maxLength: number): boolean => {
	return value.length >= minLength && value.length <= maxLength;
}