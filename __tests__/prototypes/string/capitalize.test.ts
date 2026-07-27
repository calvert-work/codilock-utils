import '../../../prototypes/string/capitalize';

describe('capitalize prototype test', () => {
	test('should capitalize the first letter of a string', () => {
		expect('hello'.capitalize()).toBe('Hello');
	});

	test('should return an empty string for an empty string', () => {
		expect(''.capitalize()).toBe('');
	});

	test('should return the string unchanged if it is already capitalized', () => {
		expect('Hello'.capitalize()).toBe('Hello');
	});

	test('should return the string unchanged if it is a number', () => {
		expect('123'.capitalize()).toBe('123');
	});

	test('should return the string unchanged if it is a symbol', () => {
		expect('!'.capitalize()).toBe('!');
	});

	test('should return the string unchanged if it is a whitespace', () => {
		expect(' '.capitalize()).toBe(' ');
	});
});