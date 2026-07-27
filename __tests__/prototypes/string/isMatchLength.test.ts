import '../../../prototypes/string/isMatchLength';

describe('isMatchLength prototype test', () => {
	test('should return true for a value within the specified length range', () => {
		expect('hello'.isMatchLength(5)).toBe(true);
	});

	test('should return false for a value shorter than the minimum length', () => {
		expect('h'.isMatchLength(0)).toBe(false);
	});

	test('should return false for a value longer than the maximum length', () => {
		expect('hello world'.isMatchLength(5)).toBe(false);
	});
});