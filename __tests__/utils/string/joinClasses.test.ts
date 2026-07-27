import { joinClasses } from "../../../utils/string/joinClasses";

describe('joinClasses util test', () => {
  test('should join classes with a space', () => {
    expect(joinClasses(['class1', 'class2', 'class3'])).toBe('class1 class2 class3');
  });

  test('should remove empty strings', () => {
    expect(joinClasses(['', 'class1', '', 'class2'])).toBe('class1 class2');
  });
});