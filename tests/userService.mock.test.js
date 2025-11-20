// Example of mocking in Jest
const userService = require('../src/userService');

// Mock the entire userService module
jest.mock('../src/userService');

describe('User Service with Mocks', () => {

  beforeEach(() => {
    // Clear all mocks before each test
    jest.clearAllMocks();
  });

  describe('fetchUser()', () => {
    test('should return user data when user exists', async () => {
      // Step 1: Setup mock return value
      const mockUser = {
        id: 1,
        name: 'Alice',
        email: 'alice@example.com'
      };

      // Step 2: Tell the mock what to return
      userService.fetchUser.mockResolvedValue(mockUser);

      // Step 3: Call the function
      const result = await userService.fetchUser(1);

      // Step 4: Verify results
      expect(result).toEqual(mockUser);
      expect(userService.fetchUser).toHaveBeenCalledWith(1);
      expect(userService.fetchUser).toHaveBeenCalledTimes(1);
    });

    test('should throw error when user not found', async () => {
      // Step 1: Mock a rejected promise (error case)
      userService.fetchUser.mockRejectedValue(new Error('User not found'));

      // Step 2 & 3: Call and verify error
      await expect(userService.fetchUser(999)).rejects.toThrow('User not found');
      expect(userService.fetchUser).toHaveBeenCalledWith(999);
    });
  });

  describe('getAllUsers()', () => {
    test('should return all users', async () => {
      // Setup
      const mockUsers = [
        { id: 1, name: 'Alice', email: 'alice@example.com' },
        { id: 2, name: 'Bob', email: 'bob@example.com' }
      ];

      userService.getAllUsers.mockResolvedValue(mockUsers);

      // Execute
      const result = await userService.getAllUsers();

      // Verify
      expect(result).toEqual(mockUsers);
      expect(result).toHaveLength(2);
      expect(userService.getAllUsers).toHaveBeenCalled();
    });
  });

  describe('createUser()', () => {
    test('should create a new user', async () => {
      // Setup
      const mockNewUser = {
        id: 3,
        name: 'Charlie',
        email: 'charlie@example.com'
      };

      userService.createUser.mockResolvedValue(mockNewUser);

      // Execute
      const result = await userService.createUser('Charlie', 'charlie@example.com');

      // Verify
      expect(result).toEqual(mockNewUser);
      expect(userService.createUser).toHaveBeenCalledWith('Charlie', 'charlie@example.com');
    });
  });
});

describe('Mock Functions - jest.fn()', () => {

  test('should create and track mock function calls', () => {
    // Step 1: Create a mock function
    const mockCallback = jest.fn();

    // Step 2: Use the mock
    mockCallback('hello');
    mockCallback('world');

    // Step 3: Verify how it was called
    expect(mockCallback).toHaveBeenCalledTimes(2);
    expect(mockCallback).toHaveBeenCalledWith('hello');
    expect(mockCallback).toHaveBeenLastCalledWith('world');
  });

  test('should return mocked values', () => {
    // Create mock with return value
    const mockAdd = jest.fn(() => 10);

    const result = mockAdd(2, 3);

    expect(result).toBe(10);
    expect(mockAdd).toHaveBeenCalledWith(2, 3);
  });

  test('should return different values on each call', () => {
    // Setup different return values
    const mockFn = jest.fn()
      .mockReturnValueOnce('first')
      .mockReturnValueOnce('second')
      .mockReturnValue('default');

    expect(mockFn()).toBe('first');
    expect(mockFn()).toBe('second');
    expect(mockFn()).toBe('default');
    expect(mockFn()).toBe('default'); // Still returns default
  });

  test('should mock implementation', () => {
    // Create mock with custom implementation
    const mockMultiply = jest.fn((a, b) => a * b);

    expect(mockMultiply(2, 3)).toBe(6);
    expect(mockMultiply(5, 4)).toBe(20);
    expect(mockMultiply).toHaveBeenCalledTimes(2);
  });
});
