// Snapshot testing examples
const { formatUser, formatUserList, formatAddress, generateUserCard } = require('../src/formatter');

describe('User Formatter Snapshots', () => {

  describe('formatUser()', () => {
    test('should format single user correctly', () => {
      const user = {
        id: 1,
        firstName: 'John',
        lastName: 'Doe',
        email: 'JOHN.DOE@EXAMPLE.COM',
        age: 30,
        joinDate: '2022-01-15'
      };

      const result = formatUser(user);

      // 🎯 This creates a snapshot!
      expect(result).toMatchSnapshot();
    });

    test('should format user with different data', () => {
      const user = {
        id: 2,
        firstName: 'Jane',
        lastName: 'Smith',
        email: 'Jane.Smith@EXAMPLE.COM',
        age: 25,
        joinDate: '2021-06-01'
      };

      const result = formatUser(user);
      expect(result).toMatchSnapshot();
    });
  });

  describe('formatUserList()', () => {
    test('should format multiple users', () => {
      const users = [
        { firstName: 'Alice', lastName: 'Johnson', email: 'alice@example.com' },
        { firstName: 'Bob', lastName: 'Williams', email: 'bob@example.com' },
        { firstName: 'Charlie', lastName: 'Brown', email: 'charlie@example.com' }
      ];

      const result = formatUserList(users);
      expect(result).toMatchSnapshot();
    });

    test('should format empty user list', () => {
      const result = formatUserList([]);
      expect(result).toMatchSnapshot();
    });

    test('should format single user in list', () => {
      const users = [
        { firstName: 'Solo', lastName: 'User', email: 'solo@example.com' }
      ];

      const result = formatUserList(users);
      expect(result).toMatchSnapshot();
    });
  });

  describe('formatAddress()', () => {
    test('should format US address', () => {
      const address = {
        street: '123 Main St',
        city: 'Springfield',
        state: 'IL',
        zip: '62701'
      };

      const result = formatAddress(address);
      expect(result).toMatchSnapshot();
    });

    test('should format address with apartment number', () => {
      const address = {
        street: '456 Oak Ave Apt 2B',
        city: 'Portland',
        state: 'OR',
        zip: '97201'
      };

      const result = formatAddress(address);
      expect(result).toMatchSnapshot();
    });
  });

  describe('generateUserCard()', () => {
    test('should generate HTML for admin user', () => {
      const user = {
        name: 'Alice Admin',
        email: 'alice@example.com',
        role: 'Admin'
      };

      const html = generateUserCard(user);
      expect(html).toMatchSnapshot();
    });

    test('should generate HTML for regular user', () => {
      const user = {
        name: 'Bob User',
        email: 'bob@example.com',
        role: 'User'
      };

      const html = generateUserCard(user);
      expect(html).toMatchSnapshot();
    });

    test('should generate HTML for moderator', () => {
      const user = {
        name: 'Charlie Moderator',
        email: 'charlie@example.com',
        role: 'Moderator'
      };

      const html = generateUserCard(user);
      expect(html).toMatchSnapshot();
    });
  });
});

describe('Inline Snapshot Examples', () => {

  test('should format user with inline snapshot', () => {
    const user = {
      id: 10,
      firstName: 'Inline',
      lastName: 'Tester',
      email: 'inline@example.com',
      age: 28,
      joinDate: '2022-03-15'
    };

    const result = formatUser(user);

    // 🎯 Inline snapshot - Jest will fill this in automatically on first run
    expect(result).toMatchInlineSnapshot(`
      {
        "age": 28,
        "email": "inline@example.com",
        "fullName": "Inline Tester",
        "id": 10,
        "memberSince": 2022,
      }
    `);
  });

  test('should format address with inline snapshot', () => {
    const address = {
      street: '789 Pine Rd',
      city: 'Austin',
      state: 'TX',
      zip: '78701'
    };

    expect(formatAddress(address)).toMatchInlineSnapshot(`"789 Pine Rd, Austin, TX 78701"`);
  });
});

describe('Property Matchers Examples', () => {

  test('should handle dynamic ID with property matcher', () => {
    // Simulate dynamic ID generation
    const user = {
      id: Math.floor(Math.random() * 1000), // Random ID!
      firstName: 'Dynamic',
      lastName: 'User',
      email: 'dynamic@example.com',
      age: 30,
      joinDate: '2020-01-01'
    };

    const result = formatUser(user);

    // 🎯 Use property matcher for the random ID
    expect(result).toMatchSnapshot({
      id: expect.any(Number) // Matches any number
    });
  });

  test('should handle dynamic timestamp', () => {
    const data = {
      id: 1,
      name: 'Test User',
      createdAt: new Date(), // Current time!
      metadata: {
        version: '1.0.0',
        timestamp: Date.now() // Current timestamp!
      }
    };

    expect(data).toMatchSnapshot({
      createdAt: expect.any(Date),
      metadata: {
        timestamp: expect.any(Number)
      }
    });
  });
});

describe('Array and Object Snapshots', () => {

  test('should snapshot array of numbers', () => {
    const numbers = [1, 2, 3, 4, 5];
    expect(numbers).toMatchSnapshot();
  });

  test('should snapshot nested object', () => {
    const config = {
      app: {
        name: 'My App',
        version: '1.0.0',
        settings: {
          theme: 'dark',
          language: 'en',
          notifications: {
            email: true,
            push: false
          }
        }
      }
    };

    expect(config).toMatchSnapshot();
  });

  test('should snapshot mixed data types', () => {
    const data = {
      string: 'hello',
      number: 42,
      boolean: true,
      null: null,
      array: [1, 2, 3],
      object: { key: 'value' }
    };

    expect(data).toMatchSnapshot();
  });
});
