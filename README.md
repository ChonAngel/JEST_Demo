# Jest Demo Project

A comprehensive demonstration of Jest testing framework with examples of unit tests, mocking, and snapshot testing.

## 🎯 Features

- ✅ **Unit Testing** - Comprehensive test coverage (84 tests)
- ✅ **Code Coverage** - 94.73% overall coverage
- ✅ **Mock Functions** - Examples of mocking modules and functions
- ✅ **Snapshot Testing** - UI and data structure snapshots (17 snapshots)
- ✅ **Best Practices** - Industry-standard testing patterns

## 📊 Test Coverage

Current coverage: **94.73%**

| File | Statements | Branches | Functions | Lines |
|------|-----------|----------|-----------|-------|
| calculator.js | 100% | 100% | 100% | 100% |
| stringUtils.js | 90.9% | 83.33% | 100% | 90.9% |

## 📁 Project Structure

```
JEST_Demo/
├── src/
│   ├── calculator.js       # Calculator functions (add, subtract, multiply, divide, power)
│   ├── stringUtils.js      # String utilities (capitalize, reverse, palindrome)
│   ├── formatter.js        # Data formatting functions
│   └── userService.js      # User service (for mocking demonstrations)
├── tests/
│   ├── calculator.test.js          # 34 calculator tests
│   ├── stringUtils.test.js         # 25 string utility tests
│   ├── formatter.snapshot.test.js  # 17 snapshot tests
│   ├── userService.mock.test.js    # 8 mocking examples
│   └── __snapshots__/              # Snapshot files
├── JESTIntegration.md              # Complete Jest setup guide
├── JestMockingGuide.md             # Comprehensive mocking guide
├── JestSnapshotGuide.md            # Snapshot testing guide
├── MOCKING_QUICK_START.md          # Quick mocking reference
├── SNAPSHOT_QUICK_START.md         # Quick snapshot reference
├── GIT_GITHUB_GUIDE.md             # Git/GitHub workflow guide
├── package.json
├── jest.config.js
└── .gitignore
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm (comes with Node.js)

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/JEST_Demo.git

# Navigate to project directory
cd JEST_Demo

# Install dependencies
npm install
```

## 🧪 Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode (auto re-run on changes)
npm run test:watch

# Run tests with coverage report
npm run test:coverage

# Run specific test file
npm test -- calculator.test.js

# Run tests matching pattern
npm test -- --testNamePattern="power"
```

## 📖 Documentation

### Quick Start Guides
- **[MOCKING_QUICK_START.md](MOCKING_QUICK_START.md)** - 5-step mocking guide
- **[SNAPSHOT_QUICK_START.md](SNAPSHOT_QUICK_START.md)** - Snapshot testing basics

### Comprehensive Guides
- **[JESTIntegration.md](JESTIntegration.md)** - Complete Jest setup and integration
- **[JestMockingGuide.md](JestMockingGuide.md)** - Advanced mocking techniques
- **[JestSnapshotGuide.md](JestSnapshotGuide.md)** - Snapshot testing deep dive
- **[GIT_GITHUB_GUIDE.md](GIT_GITHUB_GUIDE.md)** - Git and GitHub workflow

## 💡 Test Examples

### Unit Test Example
```javascript
// tests/calculator.test.js
test('should add two positive numbers', () => {
  expect(add(2, 3)).toBe(5);
});

test('should throw error when dividing by zero', () => {
  expect(() => divide(10, 0)).toThrow('Cannot divide by zero');
});
```

### Mocking Example
```javascript
// tests/userService.mock.test.js
const userService = require('../src/userService');
jest.mock('../src/userService');

test('should return user data when user exists', async () => {
  const mockUser = { id: 1, name: 'Alice', email: 'alice@example.com' };
  userService.fetchUser.mockResolvedValue(mockUser);

  const result = await userService.fetchUser(1);

  expect(result).toEqual(mockUser);
  expect(userService.fetchUser).toHaveBeenCalledWith(1);
});
```

### Snapshot Test Example
```javascript
// tests/formatter.snapshot.test.js
test('should format user correctly', () => {
  const user = {
    firstName: 'John',
    lastName: 'Doe',
    email: 'john@example.com'
  };

  const result = formatUser(user);
  expect(result).toMatchSnapshot();
});
```

## 🔧 Technologies Used

- **[Jest](https://jestjs.io/)** v30.2.0 - JavaScript testing framework
- **Node.js** - JavaScript runtime
- **JavaScript (ES6+)** - Programming language

## 📈 Test Statistics

- **Total Tests**: 84 tests
- **Test Suites**: 4 test suites
- **Snapshots**: 17 snapshots
- **Coverage**: 94.73% overall

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest new features
- Submit pull requests
- Improve documentation

## 📝 License

ISC

## ⭐ Show Your Support

Give a ⭐️ if this project helped you learn Jest testing!

---

**Happy Testing!** 🧪✨
