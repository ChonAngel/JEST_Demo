# Jest Integration Guide

This guide provides step-by-step instructions for integrating Jest testing framework into your Node.js project.

## What is Jest?

Jest is a delightful JavaScript testing framework developed and maintained by **Facebook (Meta)**. It was created in 2014 and has become one of the most popular testing frameworks in the JavaScript ecosystem.

### Background

- **Created by**: Facebook (Meta)
- **First Released**: 2014
- **Language**: JavaScript/TypeScript
- **Type**: JavaScript Testing Framework
- **Use Cases**: Unit testing, integration testing, snapshot testing
- **Supported Environments**: Node.js, Browser, React, Vue, Angular, and more

Jest was initially designed to test React applications but has evolved into a universal testing solution for any JavaScript project.

## Why Use Jest?

### Key Advantages

#### 1. **Zero Configuration**
- Works out of the box for most JavaScript projects
- No need for complex setup or configuration files
- Intelligent defaults that work for 90% of use cases

#### 2. **Fast and Parallel**
- Runs tests in parallel for maximum performance
- Intelligent test execution order (runs failed tests first)
- Watch mode re-runs only changed tests
- Isolated test environment prevents conflicts

#### 3. **Built-in Code Coverage**
- No additional tools needed (unlike other frameworks)
- Generates detailed coverage reports automatically
- HTML reports for visual coverage analysis
- Coverage thresholds to enforce quality standards

#### 4. **Powerful Mocking Capabilities**
- Built-in mocking functions and modules
- Easy to mock external dependencies
- Timer mocks for testing async code
- Automatic mock generation

#### 5. **Snapshot Testing**
- Capture and compare component outputs
- Perfect for testing UI components
- Detects unintended changes automatically
- Easy to update when changes are intentional

#### 6. **Great Developer Experience**
- Clear and readable error messages
- Interactive watch mode for rapid development
- Rich matchers for expressive assertions
- Excellent documentation and community support

#### 7. **Works with TypeScript**
- First-class TypeScript support
- Easy setup with ts-jest
- Type-safe test writing

#### 8. **All-in-One Solution**
- Test runner, assertion library, and mocking in one package
- No need to combine multiple tools (Mocha + Chai + Sinon)
- Consistent API across all features

### Comparison with Other Testing Frameworks

| Feature | Jest | Mocha | Jasmine | Vitest |
|---------|------|-------|---------|--------|
| **Configuration** | Minimal | Manual | Minimal | Minimal |
| **Speed** | Fast (parallel) | Moderate | Moderate | Very Fast |
| **Coverage** | Built-in | Requires istanbul | Requires istanbul | Built-in |
| **Mocking** | Built-in | Requires Sinon | Built-in | Built-in |
| **Assertions** | Built-in | Requires Chai | Built-in | Built-in |
| **Snapshot Testing** | ✅ Yes | ❌ No | ❌ No | ✅ Yes |
| **Watch Mode** | ✅ Yes | Limited | Limited | ✅ Yes |
| **Popularity** | Very High | High | Medium | Growing |

### When to Use Jest

✅ **Perfect For:**
- React, Vue, Angular applications
- Node.js backend applications
- Full-stack JavaScript projects
- Projects requiring comprehensive testing
- Teams wanting fast, reliable tests
- Projects needing snapshot testing
- When you want all-in-one testing solution

⚠️ **Consider Alternatives When:**
- You need extremely fast startup time (consider Vitest)
- You're working with non-JavaScript languages
- You have very specific testing requirements not covered by Jest

### Industry Adoption

Jest is widely adopted by major companies and projects:
- **Facebook/Meta** - Creator and primary user
- **Airbnb** - Uses Jest for testing
- **Twitter** - Migrated to Jest
- **Uber** - Uses Jest extensively
- **Instagram** - Built on Jest
- **Netflix** - Uses Jest for frontend testing

### Jest Ecosystem

Jest has a rich ecosystem of plugins and extensions:
- **jest-dom** - Custom matchers for DOM testing
- **ts-jest** - TypeScript support
- **jest-enzyme** - Integration with Enzyme for React
- **jest-puppeteer** - E2E testing with Puppeteer
- **jest-axe** - Accessibility testing

## Prerequisites

- Node.js and npm installed
- A Node.js project initialized with `package.json`

## Installation Steps

### 1. Initialize npm (if not already done)

```bash
npm init -y
```

This creates a `package.json` file with default configuration.

### 2. Install Jest as a Dev Dependency

```bash
npm install --save-dev jest
```

This installs Jest and adds it to the `devDependencies` section of your `package.json`.

### 3. Configure package.json Scripts

Add test scripts to your `package.json`:

```json
"scripts": {
  "test": "jest",
  "test:watch": "jest --watch",
  "test:coverage": "jest --coverage"
}
```

**Script Descriptions:**
- `test`: Runs all tests once
- `test:watch`: Runs tests in watch mode (re-runs on file changes)
- `test:coverage`: Generates a code coverage report

### 4. Create Test Files

Jest looks for test files with the following naming conventions:
- Files with `.test.js` extension (e.g., `calculator.test.js`)
- Files with `.spec.js` extension (e.g., `calculator.spec.js`)
- Files in `__tests__` directories

**Example Test File Structure:**

For a source file `src/calculator.js`, create `src/calculator.test.js`:

```javascript
const { add, subtract, multiply, divide } = require('./calculator');

describe('Calculator', () => {
  test('adds 1 + 2 to equal 3', () => {
    expect(add(1, 2)).toBe(3);
  });

  test('subtracts 5 - 2 to equal 3', () => {
    expect(subtract(5, 2)).toBe(3);
  });

  test('multiplies 3 * 4 to equal 12', () => {
    expect(multiply(3, 4)).toBe(12);
  });

  test('divides 10 / 2 to equal 5', () => {
    expect(divide(10, 2)).toBe(5);
  });

  test('throws error when dividing by zero', () => {
    expect(() => divide(10, 0)).toThrow('Cannot divide by zero');
  });
});
```

### 5. Optional: Create Jest Configuration File

Create `jest.config.js` in your project root for custom configuration:

```javascript
module.exports = {
  // Test environment
  testEnvironment: 'node',

  // Coverage directory
  coverageDirectory: 'coverage',

  // Collect coverage from these files
  collectCoverageFrom: [
    'src/**/*.js',
    '!src/**/*.test.js'
  ],

  // Coverage thresholds
  coverageThreshold: {
    global: {
      branches: 80,
      functions: 80,
      lines: 80,
      statements: 80
    }
  },

  // Test match patterns
  testMatch: [
    '**/__tests__/**/*.js',
    '**/?(*.)+(spec|test).js'
  ]
};
```

### 6. Run Tests

Execute tests using npm scripts:

```bash
# Run all tests once
npm test

# Run tests in watch mode (auto re-run on changes)
npm run test:watch

# Generate coverage report
npm run test:coverage
```

## Common Jest Matchers

```javascript
// Equality
expect(value).toBe(expectedValue);           // Strict equality (===)
expect(value).toEqual(expectedValue);        // Deep equality for objects/arrays

// Truthiness
expect(value).toBeTruthy();
expect(value).toBeFalsy();
expect(value).toBeNull();
expect(value).toBeUndefined();
expect(value).toBeDefined();

// Numbers
expect(value).toBeGreaterThan(number);
expect(value).toBeLessThan(number);
expect(value).toBeCloseTo(number, precision);

// Strings
expect(string).toMatch(/pattern/);
expect(string).toContain(substring);

// Arrays
expect(array).toContain(item);
expect(array).toHaveLength(number);

// Exceptions
expect(() => { /* code */ }).toThrow();
expect(() => { /* code */ }).toThrow(Error);
expect(() => { /* code */ }).toThrow('error message');
```

## Project Status

- ✅ Jest is installed (v30.2.0)
- ✅ Test scripts are configured in package.json
- ⚠️ Next step: Create test files for your source code

## Understanding Jest Coverage Report

When you run `npm run test:coverage`, Jest generates a coverage report showing how much of your code is tested. Here's what each field means:

### Coverage Report Fields

```
----------------|---------|----------|---------|---------|-------------------
File            | % Stmts | % Branch | % Funcs | % Lines | Uncovered Line #s
----------------|---------|----------|---------|---------|-------------------
calculator.js   |   100   |   100    |   100   |   100   |
stringUtils.js  |  90.9   |  83.33   |   100   |  90.9   | 19
----------------|---------|----------|---------|---------|-------------------
```

#### 1. **% Stmts (Statements Coverage)**
- **What it measures**: Percentage of executable statements in your code that were run during tests
- **Example**:
  ```javascript
  const x = 5;           // Statement 1
  const y = 10;          // Statement 2
  const sum = x + y;     // Statement 3
  return sum;            // Statement 4
  ```
  - If tests execute all 4 statements = **100% coverage**
  - If tests execute only 3 statements = **75% coverage**

#### 2. **% Branch (Branch Coverage)**
- **What it measures**: Percentage of conditional branches (if/else, switch, ternary operators) tested
- **Example**:
  ```javascript
  function checkAge(age) {
    if (age >= 18) {        // Branch point
      return 'adult';       // Branch 1 (true path)
    } else {
      return 'minor';       // Branch 2 (false path)
    }
  }
  ```
  - Testing only with `age = 20` = **50% branch coverage** (only true path)
  - Testing with `age = 20` AND `age = 15` = **100% branch coverage** (both paths)

#### 3. **% Funcs (Function Coverage)**
- **What it measures**: Percentage of functions that were called at least once
- **Example**:
  ```javascript
  function add(a, b) { return a + b; }        // Function 1
  function subtract(a, b) { return a - b; }   // Function 2
  function multiply(a, b) { return a * b; }   // Function 3
  ```
  - Tests call only `add()` and `subtract()` = **66.7% function coverage**
  - Tests call all three functions = **100% function coverage**

#### 4. **% Lines (Line Coverage)**
- **What it measures**: Percentage of executable lines of code that were run
- **Similar to statements but counts physical lines**
- **Example**:
  ```javascript
  1:  function calculate(x) {
  2:    const double = x * 2;
  3:    const triple = x * 3;
  4:    return double + triple;
  5:  }
  ```
  - If tests execute lines 1, 2, and 4 only = **75% line coverage** (3 out of 4 lines)

#### 5. **Uncovered Line #s (Uncovered Lines)**
- **What it shows**: Specific line numbers in the file that were NOT executed by any test
- **Example**: `19, 23-25` means:
  - Line 19 was not executed
  - Lines 23 through 25 were not executed
- **Use case**: Quickly identify which parts of your code need more tests

### How to Fix Uncovered Lines

**Step-by-Step Process:**

1. **Identify the uncovered line** - Look at the "Uncovered Line #s" column
2. **Read the source code** - Check what code is on that line
3. **Understand why it's uncovered** - Usually it's:
   - An error handling path not tested
   - A conditional branch not exercised
   - An edge case not covered
4. **Write a test case** - Create a test that executes that specific line
5. **Run coverage again** - Verify the line is now covered

**Example:**
```javascript
// Source: stringUtils.js
function isPalindrome(str) {
  if (typeof str !== 'string') {
    throw new Error('Input must be a string');  // Line 19 - UNCOVERED
  }
  // ... rest of code
}

// Fix: Add this test
test('should throw error for non-string input', () => {
  expect(() => isPalindrome(123)).toThrow('Input must be a string');
});
```

### Coverage Goals and Industry Standards

| Level | Coverage Percentage | Description |
|-------|-------------------|-------------|
| **Minimum** | 80% | Baseline for production code |
| **Good** | 90%+ | Recommended for most projects |
| **Excellent** | 95%+ | High-quality, well-tested code |
| **Perfect** | 100% | Every line tested (ideal but not always practical) |

**Note**: High coverage doesn't guarantee bug-free code, but low coverage almost always indicates insufficient testing.

### Viewing Detailed Coverage Reports

After running `npm run test:coverage`, open the HTML report for interactive line-by-line coverage:

```bash
# Open in browser (Windows)
start coverage/index.html

# Open in browser (Mac)
open coverage/index.html

# Open in browser (Linux)
xdg-open coverage/index.html
```

The HTML report shows:
- ✅ Green highlighting: Lines covered by tests
- ❌ Red highlighting: Lines NOT covered by tests
- 🟡 Yellow highlighting: Branches partially covered

## Additional Resources

- [Jest Official Documentation](https://jestjs.io/)
- [Jest CLI Options](https://jestjs.io/docs/cli)
- [Jest Matchers](https://jestjs.io/docs/expect)
- [Testing Best Practices](https://jestjs.io/docs/testing-frameworks)
- [Jest Coverage Configuration](https://jestjs.io/docs/configuration#collectcoverage-boolean)

## Troubleshooting

### Tests not found
- Ensure test files follow naming conventions (`.test.js` or `.spec.js`)
- Check that test files are in the correct directories

### Module not found errors
- Verify file paths in `require()` statements
- Ensure modules are exported using `module.exports`

### ES6 import/export not working
- Install and configure Babel for ES6+ support
- Or use Node.js with ESM support and configure Jest accordingly
