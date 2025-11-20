# Jest Mocking - Quick Start Guide

## Step-by-Step Tutorial

### Step 1: Understanding What Mocking Is

**Mocking** = Creating fake versions of functions/modules for testing

**Why?**
- Test code in isolation
- No need for real APIs or databases
- Control test conditions
- Fast tests

---

## Basic Example: Mock a Simple Function

### Step 1: Create a Mock Function

```javascript
// Create a mock function
const mockFn = jest.fn();

// Call it
mockFn('hello');

// Test it
expect(mockFn).toHaveBeenCalledWith('hello');
expect(mockFn).toHaveBeenCalledTimes(1);
```

### Step 2: Mock with Return Value

```javascript
// Mock that returns a value
const mockAdd = jest.fn(() => 10);

const result = mockAdd(5, 5);

expect(result).toBe(10); // Always returns 10, ignores actual parameters
```

### Step 3: Mock Different Return Values

```javascript
const mockFn = jest.fn()
  .mockReturnValueOnce('first')
  .mockReturnValueOnce('second')
  .mockReturnValue('default');

console.log(mockFn()); // 'first'
console.log(mockFn()); // 'second'
console.log(mockFn()); // 'default'
console.log(mockFn()); // 'default'
```

---

## Real-World Example: Mock API Calls

### Problem: Testing Code That Calls APIs

You have code that fetches user data from an API. You don't want to:
- Make real API calls in tests (slow, unreliable)
- Depend on external services
- Risk hitting rate limits

**Solution: Mock the API module!**

### Step 1: Your Code (userService.js)

```javascript
// src/userService.js
async function fetchUser(userId) {
  // This would normally call a real API
  return fetch(`https://api.example.com/users/${userId}`)
    .then(res => res.json());
}

module.exports = { fetchUser };
```

### Step 2: Create Test with Mock

```javascript
// tests/userService.test.js
const userService = require('../src/userService');

// 🎯 STEP 1: Mock the entire module
jest.mock('../src/userService');

describe('User Service', () => {

  test('should fetch user data', async () => {
    // 🎯 STEP 2: Define what the mock should return
    const mockUser = {
      id: 1,
      name: 'Alice',
      email: 'alice@example.com'
    };

    userService.fetchUser.mockResolvedValue(mockUser);

    // 🎯 STEP 3: Call the function
    const result = await userService.fetchUser(1);

    // 🎯 STEP 4: Verify results
    expect(result).toEqual(mockUser);
    expect(userService.fetchUser).toHaveBeenCalledWith(1);
  });
});
```

---

## Common Mock Patterns

### 1. Mock Successful Async Call

```javascript
mockFn.mockResolvedValue({ success: true });
```

### 2. Mock Failed Async Call (Error)

```javascript
mockFn.mockRejectedValue(new Error('API failed'));
```

### 3. Mock Multiple Calls with Different Results

```javascript
mockFn
  .mockResolvedValueOnce({ data: 'first' })
  .mockResolvedValueOnce({ data: 'second' })
  .mockResolvedValue({ data: 'default' });
```

### 4. Spy on Existing Function

```javascript
const spy = jest.spyOn(object, 'methodName');

// Use the real method
object.methodName();

// Check if it was called
expect(spy).toHaveBeenCalled();

// Clean up
spy.mockRestore();
```

---

## Essential Mock Matchers

```javascript
// Was the mock called?
expect(mockFn).toHaveBeenCalled();

// How many times?
expect(mockFn).toHaveBeenCalledTimes(3);

// With what arguments?
expect(mockFn).toHaveBeenCalledWith(arg1, arg2);

// What was the last call?
expect(mockFn).toHaveBeenLastCalledWith(arg1, arg2);

// Access call details
mockFn.mock.calls[0];      // Arguments of first call
mockFn.mock.results[0];    // Result of first call
```

---

## 5-Step Mock Testing Process

### Step 1: **Mock the Module/Function**
```javascript
jest.mock('../src/myModule');
// or
const mockFn = jest.fn();
```

### Step 2: **Setup Mock Behavior**
```javascript
myModule.myFunction.mockResolvedValue({ data: 'test' });
// or
mockFn.mockReturnValue(42);
```

### Step 3: **Execute Your Code**
```javascript
const result = await myFunction();
```

### Step 4: **Assert Results**
```javascript
expect(result).toEqual({ data: 'test' });
```

### Step 5: **Verify Mock Calls**
```javascript
expect(myModule.myFunction).toHaveBeenCalledWith(expectedArgs);
expect(mockFn).toHaveBeenCalledTimes(1);
```

---

## Practical Exercise

Try this in your project:

### Exercise 1: Mock a Calculator Function

```javascript
// Create a mock
const mockCalculate = jest.fn();

// Set return value
mockCalculate.mockReturnValue(100);

// Use it
const result = mockCalculate(10, 20);

// Test it
expect(result).toBe(100);
expect(mockCalculate).toHaveBeenCalledWith(10, 20);
```

### Exercise 2: Mock an Async Function

```javascript
// Create async mock
const mockFetchData = jest.fn();

// Mock successful response
mockFetchData.mockResolvedValue({ name: 'Test User' });

// Use it
const data = await mockFetchData();

// Test it
expect(data).toEqual({ name: 'Test User' });
```

---

## Common Mistakes to Avoid

### ❌ Mistake 1: Not Clearing Mocks Between Tests

```javascript
// BAD: Mocks accumulate calls from previous tests
test('test 1', () => {
  mockFn();
  expect(mockFn).toHaveBeenCalledTimes(1);
});

test('test 2', () => {
  mockFn();
  expect(mockFn).toHaveBeenCalledTimes(1); // FAILS! It's actually 2
});
```

**✅ Fix: Clear mocks before each test**

```javascript
beforeEach(() => {
  jest.clearAllMocks();
});
```

### ❌ Mistake 2: Forgetting to Mock Async Functions

```javascript
// BAD: Returns undefined by default
mockFn();

// GOOD: Use mockResolvedValue for promises
mockFn.mockResolvedValue(result);
```

### ❌ Mistake 3: Not Restoring Spies

```javascript
// BAD: Spy affects other tests
const spy = jest.spyOn(obj, 'method');

// GOOD: Restore after use
afterEach(() => {
  spy.mockRestore();
});
```

---

## Quick Reference Card

| Task | Code |
|------|------|
| Create mock | `jest.fn()` |
| Mock return value | `.mockReturnValue(value)` |
| Mock async success | `.mockResolvedValue(value)` |
| Mock async error | `.mockRejectedValue(error)` |
| Mock module | `jest.mock('./module')` |
| Spy on method | `jest.spyOn(obj, 'method')` |
| Clear mocks | `jest.clearAllMocks()` |
| Restore mocks | `jest.restoreAllMocks()` |
| Check if called | `.toHaveBeenCalled()` |
| Check call count | `.toHaveBeenCalledTimes(n)` |
| Check arguments | `.toHaveBeenCalledWith(args)` |

---

## Your Practice Files

I've created these files for you to practice:

1. **[JestMockingGuide.md](JestMockingGuide.md)** - Complete mocking guide with examples
2. **[src/userService.js](src/userService.js)** - Sample service to practice mocking
3. **[tests/userService.mock.test.js](tests/userService.mock.test.js)** - Working mock examples

### Run the Mock Tests

```bash
npm test -- userService.mock.test.js
```

All tests pass! ✅ 8 tests covering:
- Mocking async functions
- Mocking return values
- Mocking errors
- Tracking function calls

---

## Next Steps

1. ✅ Read [JestMockingGuide.md](JestMockingGuide.md) for detailed examples
2. ✅ Run `npm test -- userService.mock.test.js` to see mocks in action
3. 🔄 Try modifying the mock return values
4. 🔄 Create your own mock tests for calculator functions
5. 🔄 Practice mocking API calls in your own code

Happy Mocking! 🎭
