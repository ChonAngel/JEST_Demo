# Jest Mocking Guide

This guide provides step-by-step instructions for creating and using mocks in Jest.

## What is Mocking?

**Mocking** is a technique used in testing to replace real implementations with fake ones (mocks). This allows you to:
- Test code in isolation
- Avoid dependencies on external services (APIs, databases)
- Control function behavior during tests
- Verify how functions are called

## Why Use Mocks?

✅ **Isolate the code under test** - Test one piece at a time
✅ **Speed up tests** - No need to wait for real API calls or database queries
✅ **Control test conditions** - Return specific values for testing edge cases
✅ **Avoid side effects** - Don't modify real data during tests
✅ **Test error scenarios** - Simulate failures without breaking real systems

## Types of Mocks in Jest

### 1. Mock Functions (`jest.fn()`)
### 2. Mock Modules (`jest.mock()`)
### 3. Mock Timers (`jest.useFakeTimers()`)
### 4. Manual Mocks
### 5. Spy on Methods (`jest.spyOn()`)

---

## 1. Mock Functions - `jest.fn()`

Mock functions allow you to create fake functions and track how they are called.

### Basic Mock Function

```javascript
// Create a mock function
const mockFn = jest.fn();

// Call the mock
mockFn('hello');
mockFn('world');

// Test how it was called
expect(mockFn).toHaveBeenCalledTimes(2);
expect(mockFn).toHaveBeenCalledWith('hello');
expect(mockFn).toHaveBeenLastCalledWith('world');
```

### Mock Function with Return Value

```javascript
// Mock function that returns a specific value
const mockAdd = jest.fn(() => 10);

const result = mockAdd(5, 5);

expect(result).toBe(10);
expect(mockAdd).toHaveBeenCalledWith(5, 5);
```

### Mock Function with Different Return Values

```javascript
// Return different values on each call
const mockFn = jest.fn()
  .mockReturnValueOnce(10)
  .mockReturnValueOnce(20)
  .mockReturnValue(30);

console.log(mockFn()); // 10
console.log(mockFn()); // 20
console.log(mockFn()); // 30
console.log(mockFn()); // 30
```

### Mock Function Implementations

```javascript
// Change implementation
const mockFn = jest.fn((a, b) => a + b);

expect(mockFn(2, 3)).toBe(5);

// Change implementation on the fly
mockFn.mockImplementation((a, b) => a * b);

expect(mockFn(2, 3)).toBe(6);
```

---

## 2. Mock Modules - `jest.mock()`

Mock entire modules to replace their exports with mock implementations.

### Example: Mocking an External API Module

#### Step 1: Create the API Module

Create `src/apiService.js`:

```javascript
// src/apiService.js
const axios = require('axios');

async function fetchUserData(userId) {
  const response = await axios.get(`https://api.example.com/users/${userId}`);
  return response.data;
}

async function createUser(userData) {
  const response = await axios.post('https://api.example.com/users', userData);
  return response.data;
}

module.exports = {
  fetchUserData,
  createUser
};
```

#### Step 2: Create the User Service

Create `src/userService.js`:

```javascript
// src/userService.js
const { fetchUserData, createUser } = require('./apiService');

async function getUserInfo(userId) {
  try {
    const user = await fetchUserData(userId);
    return {
      id: user.id,
      name: user.name,
      email: user.email
    };
  } catch (error) {
    throw new Error('Failed to fetch user');
  }
}

async function registerUser(name, email) {
  const userData = { name, email };
  const result = await createUser(userData);
  return result;
}

module.exports = {
  getUserInfo,
  registerUser
};
```

#### Step 3: Create Tests with Mocks

Create `tests/userService.test.js`:

```javascript
// tests/userService.test.js
const { getUserInfo, registerUser } = require('../src/userService');
const apiService = require('../src/apiService');

// Mock the entire apiService module
jest.mock('../src/apiService');

describe('User Service', () => {

  // Clear all mocks before each test
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('getUserInfo()', () => {
    test('should fetch and return user info', async () => {
      // Arrange: Set up mock return value
      const mockUser = {
        id: 1,
        name: 'John Doe',
        email: 'john@example.com',
        phone: '123-456-7890' // Extra field that won't be returned
      };

      apiService.fetchUserData.mockResolvedValue(mockUser);

      // Act: Call the function
      const result = await getUserInfo(1);

      // Assert: Check results
      expect(result).toEqual({
        id: 1,
        name: 'John Doe',
        email: 'john@example.com'
      });
      expect(apiService.fetchUserData).toHaveBeenCalledWith(1);
      expect(apiService.fetchUserData).toHaveBeenCalledTimes(1);
    });

    test('should throw error when API fails', async () => {
      // Arrange: Mock a rejected promise (error)
      apiService.fetchUserData.mockRejectedValue(new Error('API Error'));

      // Act & Assert
      await expect(getUserInfo(1)).rejects.toThrow('Failed to fetch user');
    });
  });

  describe('registerUser()', () => {
    test('should create a new user', async () => {
      // Arrange
      const mockResponse = {
        id: 2,
        name: 'Jane Smith',
        email: 'jane@example.com',
        createdAt: '2025-01-01'
      };

      apiService.createUser.mockResolvedValue(mockResponse);

      // Act
      const result = await registerUser('Jane Smith', 'jane@example.com');

      // Assert
      expect(result).toEqual(mockResponse);
      expect(apiService.createUser).toHaveBeenCalledWith({
        name: 'Jane Smith',
        email: 'jane@example.com'
      });
    });
  });
});
```

---

## 3. Spy on Methods - `jest.spyOn()`

Spy on existing methods without completely replacing them.

### Example: Spying on Calculator Methods

```javascript
// tests/calculator.spy.test.js
const calculator = require('../src/calculator');

describe('Calculator Spies', () => {

  test('should spy on add function', () => {
    // Create a spy on the add function
    const addSpy = jest.spyOn(calculator, 'add');

    // Call the real function
    const result = calculator.add(2, 3);

    // Verify the result (real implementation)
    expect(result).toBe(5);

    // Verify the spy tracked the call
    expect(addSpy).toHaveBeenCalledWith(2, 3);
    expect(addSpy).toHaveBeenCalledTimes(1);

    // Restore original implementation
    addSpy.mockRestore();
  });

  test('should spy and mock implementation', () => {
    // Spy and change implementation
    const multiplySpy = jest.spyOn(calculator, 'multiply')
      .mockImplementation(() => 999);

    const result = calculator.multiply(2, 3);

    // Returns mocked value, not real calculation
    expect(result).toBe(999);
    expect(multiplySpy).toHaveBeenCalledWith(2, 3);

    // Restore
    multiplySpy.mockRestore();
  });
});
```

---

## 4. Mock Timers

Mock `setTimeout`, `setInterval`, and `Date` for time-dependent tests.

### Example: Testing Delayed Functions

#### Step 1: Create a Timer Module

Create `src/timerService.js`:

```javascript
// src/timerService.js
function delayedGreeting(name, callback) {
  setTimeout(() => {
    callback(`Hello, ${name}!`);
  }, 1000);
}

function repeatMessage(message, callback) {
  let count = 0;
  const intervalId = setInterval(() => {
    count++;
    callback(`${message} (${count})`);

    if (count >= 3) {
      clearInterval(intervalId);
    }
  }, 1000);

  return intervalId;
}

module.exports = {
  delayedGreeting,
  repeatMessage
};
```

#### Step 2: Create Tests with Timer Mocks

Create `tests/timerService.test.js`:

```javascript
// tests/timerService.test.js
const { delayedGreeting, repeatMessage } = require('../src/timerService');

describe('Timer Service', () => {

  beforeEach(() => {
    // Enable fake timers
    jest.useFakeTimers();
  });

  afterEach(() => {
    // Restore real timers
    jest.useRealTimers();
  });

  test('should call callback after delay', () => {
    const mockCallback = jest.fn();

    // Start the delayed function
    delayedGreeting('Alice', mockCallback);

    // Callback should not be called yet
    expect(mockCallback).not.toHaveBeenCalled();

    // Fast-forward time by 1000ms
    jest.advanceTimersByTime(1000);

    // Now callback should be called
    expect(mockCallback).toHaveBeenCalledWith('Hello, Alice!');
    expect(mockCallback).toHaveBeenCalledTimes(1);
  });

  test('should repeat message 3 times', () => {
    const mockCallback = jest.fn();

    repeatMessage('Test', mockCallback);

    // Fast-forward 1 second
    jest.advanceTimersByTime(1000);
    expect(mockCallback).toHaveBeenCalledWith('Test (1)');

    // Fast-forward another second
    jest.advanceTimersByTime(1000);
    expect(mockCallback).toHaveBeenCalledWith('Test (2)');

    // Fast-forward another second
    jest.advanceTimersByTime(1000);
    expect(mockCallback).toHaveBeenCalledWith('Test (3)');

    // Total 3 calls
    expect(mockCallback).toHaveBeenCalledTimes(3);
  });

  test('should run all timers at once', () => {
    const mockCallback = jest.fn();

    repeatMessage('Quick', mockCallback);

    // Run all pending timers
    jest.runAllTimers();

    // All 3 calls should have happened
    expect(mockCallback).toHaveBeenCalledTimes(3);
  });
});
```

---

## 5. Mock Implementation Example: Database Service

### Step 1: Create Database Module

Create `src/database.js`:

```javascript
// src/database.js
class Database {
  constructor() {
    this.connected = false;
  }

  connect() {
    // Real database connection logic
    this.connected = true;
    return Promise.resolve('Connected to database');
  }

  query(sql) {
    if (!this.connected) {
      throw new Error('Not connected to database');
    }
    // Real query logic
    return Promise.resolve([]);
  }

  close() {
    this.connected = false;
    return Promise.resolve('Connection closed');
  }
}

module.exports = Database;
```

### Step 2: Create User Repository

Create `src/userRepository.js`:

```javascript
// src/userRepository.js
const Database = require('./database');

class UserRepository {
  constructor() {
    this.db = new Database();
  }

  async findUserById(id) {
    await this.db.connect();
    const result = await this.db.query(`SELECT * FROM users WHERE id = ${id}`);
    await this.db.close();
    return result[0];
  }

  async getAllUsers() {
    await this.db.connect();
    const result = await this.db.query('SELECT * FROM users');
    await this.db.close();
    return result;
  }
}

module.exports = UserRepository;
```

### Step 3: Create Tests with Mocked Database

Create `tests/userRepository.test.js`:

```javascript
// tests/userRepository.test.js
const UserRepository = require('../src/userRepository');
const Database = require('../src/database');

// Mock the entire Database class
jest.mock('../src/database');

describe('User Repository', () => {
  let userRepo;
  let mockDb;

  beforeEach(() => {
    // Clear all mocks
    jest.clearAllMocks();

    // Create a mock database instance
    mockDb = {
      connect: jest.fn().mockResolvedValue('Connected'),
      query: jest.fn(),
      close: jest.fn().mockResolvedValue('Closed'),
      connected: false
    };

    // Mock the Database constructor to return our mock
    Database.mockImplementation(() => mockDb);

    // Create repository with mocked database
    userRepo = new UserRepository();
  });

  test('should find user by id', async () => {
    // Arrange
    const mockUser = { id: 1, name: 'Alice', email: 'alice@example.com' };
    mockDb.query.mockResolvedValue([mockUser]);

    // Act
    const result = await userRepo.findUserById(1);

    // Assert
    expect(result).toEqual(mockUser);
    expect(mockDb.connect).toHaveBeenCalled();
    expect(mockDb.query).toHaveBeenCalledWith('SELECT * FROM users WHERE id = 1');
    expect(mockDb.close).toHaveBeenCalled();
  });

  test('should get all users', async () => {
    // Arrange
    const mockUsers = [
      { id: 1, name: 'Alice', email: 'alice@example.com' },
      { id: 2, name: 'Bob', email: 'bob@example.com' }
    ];
    mockDb.query.mockResolvedValue(mockUsers);

    // Act
    const result = await userRepo.getAllUsers();

    // Assert
    expect(result).toEqual(mockUsers);
    expect(result).toHaveLength(2);
    expect(mockDb.connect).toHaveBeenCalled();
    expect(mockDb.query).toHaveBeenCalledWith('SELECT * FROM users');
    expect(mockDb.close).toHaveBeenCalled();
  });
});
```

---

## Jest Mock Matchers

### Common Mock Assertions

```javascript
// Check if mock was called
expect(mockFn).toHaveBeenCalled();
expect(mockFn).not.toHaveBeenCalled();

// Check number of calls
expect(mockFn).toHaveBeenCalledTimes(3);

// Check call arguments
expect(mockFn).toHaveBeenCalledWith(arg1, arg2);
expect(mockFn).toHaveBeenLastCalledWith(arg1, arg2);
expect(mockFn).toHaveBeenNthCalledWith(2, arg1, arg2); // 2nd call

// Check if called with specific argument
expect(mockFn).toHaveBeenCalledWith(
  expect.objectContaining({ name: 'Alice' })
);

// Access call information
expect(mockFn.mock.calls.length).toBe(2);
expect(mockFn.mock.calls[0][0]).toBe('first argument of first call');
expect(mockFn.mock.results[0].value).toBe('return value of first call');
```

---

## Best Practices for Mocking

### 1. **Clear Mocks Between Tests**
```javascript
beforeEach(() => {
  jest.clearAllMocks(); // Clear call history
});
```

### 2. **Mock Only What You Need**
```javascript
// Good: Mock specific module
jest.mock('../src/apiService');

// Avoid: Mocking everything unnecessarily
```

### 3. **Use Descriptive Mock Data**
```javascript
// Good: Clear what the mock represents
const mockUser = {
  id: 1,
  name: 'Test User',
  email: 'test@example.com'
};

// Avoid: Unclear mock data
const data = { a: 1, b: 'x' };
```

### 4. **Test the Mock Setup**
```javascript
test('should set up mock correctly', () => {
  // Verify mock is configured as expected
  expect(mockFn).toBeDefined();
  expect(typeof mockFn).toBe('function');
});
```

### 5. **Restore Spies**
```javascript
afterEach(() => {
  jest.restoreAllMocks(); // Restore all spies
});
```

---

## Summary

| Mock Type | Use Case | Syntax |
|-----------|----------|--------|
| **Mock Function** | Create fake function | `jest.fn()` |
| **Mock Module** | Replace entire module | `jest.mock('./module')` |
| **Spy** | Watch existing function | `jest.spyOn(obj, 'method')` |
| **Mock Timer** | Control time | `jest.useFakeTimers()` |
| **Mock Implementation** | Custom mock behavior | `.mockImplementation()` |
| **Mock Return Value** | Set return value | `.mockReturnValue()` |
| **Mock Promise** | Mock async functions | `.mockResolvedValue()` / `.mockRejectedValue()` |

## Quick Reference

```javascript
// Create mock
const mock = jest.fn();

// Set return value
mock.mockReturnValue(42);
mock.mockResolvedValue(Promise.resolve(42));
mock.mockRejectedValue(new Error('fail'));

// Set implementation
mock.mockImplementation((x) => x * 2);

// Clear history
mock.mockClear();

// Reset everything
mock.mockReset();

// Restore original
mock.mockRestore();
```

---

## Next Steps

1. Practice with simple mock functions
2. Try mocking modules in your project
3. Experiment with spies
4. Test async code with mock promises
5. Use timer mocks for delayed functions

Happy Testing! 🧪
