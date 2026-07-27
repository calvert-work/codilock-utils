import '../../../prototypes/password/isValidPassword';

describe("isValidPassword prototype test", () => {
  test("should return true for a valid password", () => {
    expect("Password1!".isValidPassword()).toBe(true);
  });

  test("should return true for a password with all allowed special characters", () => {
    expect("Pass1@word".isValidPassword()).toBe(true);
    expect("Pass1$word".isValidPassword()).toBe(true);
    expect("Pass1!word".isValidPassword()).toBe(true);
    expect("Pass1%word".isValidPassword()).toBe(true);
    expect("Pass1*word".isValidPassword()).toBe(true);
    expect("Pass1?word".isValidPassword()).toBe(true);
    expect("Pass1&word".isValidPassword()).toBe(true);
    expect("Password1#".isValidPassword()).toBe(true);
    expect("Password1^".isValidPassword()).toBe(true);
    expect("Password1(".isValidPassword()).toBe(true);
    expect("Password1)".isValidPassword()).toBe(true);
    expect("Password1+".isValidPassword()).toBe(true);
    expect("Password1=".isValidPassword()).toBe(true);
    expect("Password1_".isValidPassword()).toBe(true);
    expect("Password1-".isValidPassword()).toBe(true);
  });

  test("should return false when the password is less than 8 characters", () => {
    expect("Aa1@abc".isValidPassword()).toBe(false);
  });

  test("should return false when missing an uppercase letter", () => {
    expect("password1!".isValidPassword()).toBe(false);
  });

  test("should return false when missing a lowercase letter", () => {
    expect("PASSWORD1!".isValidPassword()).toBe(false);
  });

  test("should return false when missing a digit", () => {
    expect("Password!".isValidPassword()).toBe(false);
  });

  test("should return false when missing a special character", () => {
    expect("Password1".isValidPassword()).toBe(false);
  });

  test("should return false when containing a space", () => {
    expect("Password 1!".isValidPassword()).toBe(false);
  });

  test("should return false when containing a tab", () => {
    expect("Password\t1!".isValidPassword()).toBe(false);
  });

  test("should return false when containing a newline", () => {
    expect("Password\n1!".isValidPassword()).toBe(false);
  });

  test("should return false for an empty string", () => {
    expect("".isValidPassword()).toBe(false);
  });

  test("should return false when only numbers are provided", () => {
    expect("12345678".isValidPassword()).toBe(false);
  });

  test("should return false when only special characters are provided", () => {
    expect("@$!%*?&&".isValidPassword()).toBe(false);
  });

  test("should return false when only letters are provided", () => {
    expect("Password".isValidPassword()).toBe(false);
  });

  test("should return false when only uppercase letters and digits are provided", () => {
    expect("PASSWORD1".isValidPassword()).toBe(false);
  });

  test("should return false when only lowercase letters and digits are provided", () => {
    expect("password1".isValidPassword()).toBe(false);
  });

  test("should return false when only letters and special characters are provided", () => {
    expect("Password!".isValidPassword()).toBe(false);
  });

  test("should return true for a long valid password", () => {
    expect(
      "ThisIsAVeryLongPassword123!WithMultipleUppercaseLowercaseAndNumbers"
        .isValidPassword(),
    ).toBe(true);
  });
});