import "../../../prototypes/email/isValidEmail";

describe("String.prototype.isValidEmail", () => {
	test("should return true for a standard email", () => {
		expect("test@example.com".isValidEmail()).toBe(true);
	});

	test("should return true for an email with subdomains", () => {
		expect("john.doe@example.co.uk".isValidEmail()).toBe(true);
	});

	test("should return true for an email containing valid special characters", () => {
		expect("john_doe+work-123@example-domain.com".isValidEmail()).toBe(true);
	});

	test("should return false for an empty string", () => {
		expect("".isValidEmail()).toBe(false);
	});

	test("should return false when missing the @ symbol", () => {
		expect("testexample.com".isValidEmail()).toBe(false);
	});

	test("should return false when there are multiple @ symbols", () => {
		expect("test@@example.com".isValidEmail()).toBe(false);
	});

	test("should return false when the local part starts with a dot", () => {
		expect(".test@example.com".isValidEmail()).toBe(false);
	});

	test("should return false when the local part ends with a dot", () => {
		expect("test.@example.com".isValidEmail()).toBe(false);
	});

	test("should return false when the local part contains consecutive dots", () => {
		expect("te..st@example.com".isValidEmail()).toBe(false);
	});

	test("should return false when the domain contains consecutive dots", () => {
		expect("test@example..com".isValidEmail()).toBe(false);
	});

	test("should return false when the domain starts with a dot", () => {
		expect("test@.example.com".isValidEmail()).toBe(false);
	});

	test("should return false when the domain ends with a dot", () => {
		expect("test@example.com.".isValidEmail()).toBe(false);
	});

	test("should return false when the domain has no TLD", () => {
		expect("test@example".isValidEmail()).toBe(false);
	});

	test("should return false when the TLD is only one character", () => {
		expect("test@example.c".isValidEmail()).toBe(false);
	});

	test("should return false when the domain starts with a hyphen", () => {
		expect("test@-example.com".isValidEmail()).toBe(false);
	});

	test("should return false when the domain ends with a hyphen", () => {
		expect("test@example-.com".isValidEmail()).toBe(false);
	});

	test("should return false when the local part contains invalid characters", () => {
		expect("test()@example.com".isValidEmail()).toBe(false);
	});

	test("should return false when the domain contains invalid characters", () => {
		expect("test@example!.com".isValidEmail()).toBe(false);
	});
});