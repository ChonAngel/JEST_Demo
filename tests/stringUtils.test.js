const { capitalize, reverseString, isPalindrome } = require('../src/stringUtils');

describe('String Utility Functions', () => {

  // Test suite for capitalize function
  describe('capitalize()', () => {
    test('should capitalize first letter of lowercase string', () => {
      expect(capitalize('hello')).toBe('Hello');
    });

    test('should handle already capitalized string', () => {
      expect(capitalize('Hello')).toBe('Hello');
    });

    test('should handle all uppercase string', () => {
      expect(capitalize('HELLO')).toBe('Hello');
    });

    test('should throw error for non-string input', () => {
      expect(() => capitalize(123)).toThrow('Input must be a string');
    });
  });

  // Test suite for reverseString function
  describe('reverseString()', () => {
    test('should reverse a simple string', () => {
      expect(reverseString('hello')).toBe('olleh');
    });

    test('should handle single character', () => {
      expect(reverseString('a')).toBe('a');
    });

    test('should handle empty string', () => {
      expect(reverseString('')).toBe('');
    });

    test('should throw error for non-string input', () => {
      expect(() => reverseString(null)).toThrow('Input must be a string');
    });
  });

  // Test suite for isPalindrome function
  describe('isPalindrome()', () => {
    test('should return true for palindrome word', () => {
      expect(isPalindrome('racecar')).toBe(true);
    });

    test('should return true for palindrome with spaces', () => {
      expect(isPalindrome('race car')).toBe(true);
    });

    test('should return true for palindrome phrase', () => {
      expect(isPalindrome('A man a plan a canal Panama')).toBe(true);
    });

    test('should return false for non-palindrome', () => {
      expect(isPalindrome('hello')).toBe(false);
    });

    test('should handle empty string as palindrome', () => {
      expect(isPalindrome('')).toBe(true);
    });

    test('should be case insensitive', () => {
      expect(isPalindrome('RaceCar')).toBe(true);
    });

    test('should throw error for non-string input', () => {
      expect(() => isPalindrome(123)).toThrow('Input must be a string');
    });
  });

});
