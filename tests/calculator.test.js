const { add, subtract, multiply, divide, power } = require('../src/calculator');

describe('Calculator Functions', () => {

  // Test suite for add function
  describe('add()', () => {
    test('should add two positive numbers', () => {
      expect(add(2, 3)).toBe(5);
    });

    test('should add negative numbers', () => {
      expect(add(-2, -3)).toBe(-5);
    });

    test('should add positive and negative numbers', () => {
      expect(add(10, -5)).toBe(5);
    });

  });


  // Test suite for subtract function
  describe('subtract()', () => {
    test('should subtract two numbers', () => {
      expect(subtract(10, 5)).toBe(5);
    });

    test('should handle negative results', () => {
      expect(subtract(5, 10)).toBe(-5);
    });
  });

  // Test suite for multiply function
  describe('multiply()', () => {
    test('should multiply two positive numbers', () => {
      expect(multiply(3, 4)).toBe(12);
    });

    test('should multiply by zero', () => {
      expect(multiply(5, 0)).toBe(0);
    });

    test('should multiply negative numbers', () => {
      expect(multiply(-2, -3)).toBe(6);
    });
  });

  // Test suite for divide function
  describe('divide()', () => {
    test('should divide two numbers', () => {
      expect(divide(10, 2)).toBe(5);
    });

    test('should handle decimal results', () => {
      expect(divide(10, 3)).toBeCloseTo(3.33, 2);
    });

    test('should throw error when dividing by zero', () => {
      expect(() => divide(10, 0)).toThrow('Cannot divide by zero');
    });
  });

  // Test suite for power function
  describe('power()', () => {
    test('should raise a number to a positive power', () => {
      expect(power(2, 3)).toBe(8);
    });

    test('should handle power of 2', () => {
      expect(power(5, 2)).toBe(25);
    });

    test('should handle power of 0', () => {
      expect(power(10, 0)).toBe(1);
    });

    test('should handle power of 1', () => {
      expect(power(7, 1)).toBe(7);
    });

    test('should handle negative exponents', () => {
      expect(power(2, -2)).toBe(0.25);
    });

    test('should handle negative base with even exponent', () => {
      expect(power(-3, 2)).toBe(9);
    });

    test('should handle negative base with odd exponent', () => {
      expect(power(-2, 3)).toBe(-8);
    });

    test('should handle fractional exponents (square root)', () => {
      expect(power(9, 0.5)).toBe(3);
    });

    test('should handle large exponents', () => {
      expect(power(2, 10)).toBe(1024);
    });
  });

});
