# Jest Snapshot Testing Guide

## What is Snapshot Testing?

**Snapshot testing** is a way to test that your UI or data structures don't change unexpectedly. Jest captures the output of your code and saves it as a "snapshot" file. In future test runs, Jest compares the new output against the saved snapshot.

### Simple Explanation

Think of it like taking a photo:
1. **First time**: Jest takes a "photo" (snapshot) of your output
2. **Later times**: Jest compares new output to the saved "photo"
3. **If different**: Test fails and shows you what changed
4. **If expected**: You can update the snapshot

## Why Use Snapshot Testing?

✅ **Catch unintended changes** - Alerts you when output changes unexpectedly
✅ **Fast to write** - No need to manually write assertions
✅ **Great for UI components** - Perfect for React, Vue components
✅ **Documents output** - Snapshot files serve as documentation
✅ **Easy to review changes** - Git diffs show exactly what changed

⚠️ **When NOT to use:**
- Testing logic or algorithms (use regular assertions)
- Frequently changing outputs
- Large, complex objects without structure

---

## How Snapshot Testing Works

### The Process

```
1. First Run:
   Your Code → Output → Jest saves to __snapshots__/file.test.js.snap

2. Subsequent Runs:
   Your Code → Output → Compare with saved snapshot
                      ↓
                   Pass ✅ or Fail ❌

3. If Intentional Change:
   Press 'u' to update snapshot
```

---

## Basic Snapshot Testing

### Step 1: Create a Simple Function

Create `src/formatter.js`:

```javascript
// src/formatter.js
function formatUser(user) {
  return {
    id: user.id,
    fullName: `${user.firstName} ${user.lastName}`,
    email: user.email.toLowerCase(),
    age: user.age,
    memberSince: new Date(user.joinDate).getFullYear()
  };
}

function formatUserList(users) {
  return users.map(user => ({
    name: `${user.firstName} ${user.lastName}`,
    contact: user.email
  }));
}

module.exports = {
  formatUser,
  formatUserList
};
```

### Step 2: Create Snapshot Test

Create `tests/formatter.test.js`:

```javascript
// tests/formatter.test.js
const { formatUser, formatUserList } = require('../src/formatter');

describe('User Formatter Snapshots', () => {

  test('should format single user correctly', () => {
    const user = {
      id: 1,
      firstName: 'John',
      lastName: 'Doe',
      email: 'JOHN.DOE@EXAMPLE.COM',
      age: 30,
      joinDate: '2020-01-15'
    };

    const result = formatUser(user);

    // 🎯 This creates a snapshot!
    expect(result).toMatchSnapshot();
  });

  test('should format user list correctly', () => {
    const users = [
      { firstName: 'Alice', lastName: 'Smith', email: 'alice@example.com' },
      { firstName: 'Bob', lastName: 'Jones', email: 'bob@example.com' }
    ];

    const result = formatUserList(users);

    // 🎯 Creates another snapshot
    expect(result).toMatchSnapshot();
  });
});
```

### Step 3: Run the Test

```bash
npm test
```

**First run creates snapshot files:**
```
PASS tests/formatter.test.js
 ✓ should format single user correctly
 ✓ should format user list correctly

 › 2 snapshots written.
```

### Step 4: Check the Snapshot File

Jest creates `tests/__snapshots__/formatter.test.js.snap`:

```javascript
// Jest Snapshot v1

exports[`User Formatter Snapshots should format single user correctly 1`] = `
{
  "age": 30,
  "email": "john.doe@example.com",
  "fullName": "John Doe",
  "id": 1,
  "memberSince": 2020,
}
`;

exports[`User Formatter Snapshots should format user list correctly 1`] = `
[
  {
    "contact": "alice@example.com",
    "name": "Alice Smith",
  },
  {
    "contact": "bob@example.com",
    "name": "Bob Jones",
  },
]
`;
```

---

## Inline Snapshots

Instead of separate files, you can save snapshots directly in your test file.

### Example: Inline Snapshot

```javascript
test('should format user inline', () => {
  const user = {
    id: 1,
    firstName: 'Jane',
    lastName: 'Doe',
    email: 'jane@example.com',
    age: 25,
    joinDate: '2021-06-01'
  };

  const result = formatUser(user);

  // 🎯 Inline snapshot
  expect(result).toMatchInlineSnapshot(`
    {
      "age": 25,
      "email": "jane@example.com",
      "fullName": "Jane Doe",
      "id": 1,
      "memberSince": 2021,
    }
  `);
});
```

**First run**: Jest automatically fills in the snapshot
**Later runs**: Jest compares against this inline snapshot

---

## Snapshot Testing HTML/React Components

### Example 1: HTML String Snapshot

Create `src/htmlGenerator.js`:

```javascript
// src/htmlGenerator.js
function generateUserCard(user) {
  return `
    <div class="user-card">
      <h2>${user.name}</h2>
      <p class="email">${user.email}</p>
      <span class="badge">${user.role}</span>
    </div>
  `.trim();
}

function generateButton(text, variant = 'primary') {
  return `
    <button class="btn btn-${variant}">
      ${text}
    </button>
  `.trim();
}

module.exports = {
  generateUserCard,
  generateButton
};
```

Create `tests/htmlGenerator.test.js`:

```javascript
// tests/htmlGenerator.test.js
const { generateUserCard, generateButton } = require('../src/htmlGenerator');

describe('HTML Generator Snapshots', () => {

  test('should generate user card HTML', () => {
    const user = {
      name: 'Alice Johnson',
      email: 'alice@example.com',
      role: 'Admin'
    };

    const html = generateUserCard(user);

    expect(html).toMatchSnapshot();
  });

  test('should generate primary button', () => {
    const button = generateButton('Click Me');
    expect(button).toMatchSnapshot();
  });

  test('should generate secondary button', () => {
    const button = generateButton('Cancel', 'secondary');
    expect(button).toMatchSnapshot();
  });
});
```

---

## Property Matchers

Sometimes parts of your snapshot are dynamic (like timestamps, IDs). Use property matchers to handle these.

### Example: Dynamic Properties

```javascript
test('should handle dynamic properties', () => {
  const data = {
    id: Math.random(), // Changes every time!
    name: 'Alice',
    createdAt: new Date(), // Current timestamp!
    updatedAt: new Date()
  };

  expect(data).toMatchSnapshot({
    id: expect.any(Number),           // Match any number
    createdAt: expect.any(Date),      // Match any date
    updatedAt: expect.any(Date)
  });
});
```

### More Property Matchers

```javascript
test('property matchers examples', () => {
  const obj = {
    id: 123,
    name: 'Test',
    email: 'test@example.com',
    age: 25,
    tags: ['javascript', 'testing']
  };

  expect(obj).toMatchSnapshot({
    id: expect.any(Number),
    email: expect.stringContaining('@'),
    age: expect.any(Number),
    tags: expect.arrayContaining(['javascript'])
  });
});
```

---

## Updating Snapshots

### When Output Changes

**Scenario**: You intentionally change your code's output

```javascript
// Before: returns "Hello, John"
function greet(name) {
  return `Hello, ${name}`;
}

// After: returns "Hello, John!"
function greet(name) {
  return `Hello, ${name}!`;  // Added exclamation mark
}
```

**Test will fail:**
```
FAIL tests/greet.test.js
  ✕ should greet user

  Snapshot name: `should greet user 1`

  - Snapshot
  + Received

  - Hello, John
  + Hello, John!
```

### Update Snapshot Options

#### Option 1: Update All Snapshots
```bash
npm test -- -u
# or
npm test -- --updateSnapshot
```

#### Option 2: Update Interactively (Watch Mode)
```bash
npm test -- --watch
```

Press `u` to update failing snapshots

#### Option 3: Update Specific Test
```bash
npm test -- --testNamePattern="should greet user" -u
```

---

## Best Practices

### 1. Keep Snapshots Small and Focused

❌ **Bad: Too large**
```javascript
test('entire page snapshot', () => {
  const page = generateEntirePage(); // 1000+ lines
  expect(page).toMatchSnapshot();
});
```

✅ **Good: Focused**
```javascript
test('user card component', () => {
  const card = generateUserCard(user);
  expect(card).toMatchSnapshot();
});

test('navigation menu', () => {
  const nav = generateNav();
  expect(nav).toMatchSnapshot();
});
```

### 2. Name Tests Descriptively

❌ **Bad**
```javascript
test('test 1', () => {
  expect(data).toMatchSnapshot();
});
```

✅ **Good**
```javascript
test('should format user with admin role', () => {
  expect(formatUser(adminUser)).toMatchSnapshot();
});
```

### 3. Review Snapshot Changes in Git

Always review snapshot changes before committing:
```bash
git diff tests/__snapshots__/
```

### 4. Use Property Matchers for Dynamic Data

❌ **Bad: Fails due to timestamps**
```javascript
test('user with timestamp', () => {
  const user = createUser(); // Has Date.now()
  expect(user).toMatchSnapshot();
});
```

✅ **Good: Handle dynamic data**
```javascript
test('user with timestamp', () => {
  const user = createUser();
  expect(user).toMatchSnapshot({
    createdAt: expect.any(Number)
  });
});
```

### 5. Don't Snapshot Large Objects

❌ **Bad**
```javascript
test('entire database dump', () => {
  const db = fetchEntireDatabase();
  expect(db).toMatchSnapshot(); // 10,000 lines!
});
```

✅ **Good**
```javascript
test('specific user record', () => {
  const user = db.findUser(1);
  expect(user).toMatchSnapshot();
});
```

---

## Snapshot Testing Commands

| Command | Description |
|---------|-------------|
| `npm test` | Run tests, fail if snapshots don't match |
| `npm test -- -u` | Update all snapshots |
| `npm test -- --watch` | Watch mode (press `u` to update) |
| `npm test -- --updateSnapshot` | Same as `-u` |
| `jest --clearCache` | Clear Jest cache (if snapshots seem stuck) |

---

## Common Snapshot Patterns

### Pattern 1: Testing Object Structure

```javascript
test('API response structure', () => {
  const response = {
    status: 200,
    data: {
      users: [{ id: 1, name: 'Alice' }],
      total: 1
    },
    timestamp: Date.now()
  };

  expect(response).toMatchSnapshot({
    timestamp: expect.any(Number)
  });
});
```

### Pattern 2: Testing Array of Items

```javascript
test('list of products', () => {
  const products = [
    { id: 1, name: 'Laptop', price: 999 },
    { id: 2, name: 'Mouse', price: 29 },
    { id: 3, name: 'Keyboard', price: 79 }
  ];

  expect(products).toMatchSnapshot();
});
```

### Pattern 3: Testing Formatted Strings

```javascript
test('markdown output', () => {
  const markdown = `
# Heading

This is a paragraph with **bold** text.

- Item 1
- Item 2
  `.trim();

  expect(markdown).toMatchSnapshot();
});
```

### Pattern 4: Testing Error Messages

```javascript
test('error message format', () => {
  const error = new Error('User not found');
  error.code = 404;
  error.details = { userId: 123 };

  expect({
    message: error.message,
    code: error.code,
    details: error.details
  }).toMatchSnapshot();
});
```

---

## Snapshot Testing vs Regular Assertions

### When to Use Snapshots

✅ **Use Snapshots For:**
- UI components (HTML, JSX)
- API response structures
- Configuration objects
- Formatted text output
- Data transformations

### When to Use Regular Assertions

✅ **Use Regular Assertions For:**
- Testing specific values
- Business logic
- Mathematical calculations
- Boolean conditions

### Example Comparison

```javascript
// ❌ Don't use snapshot for simple values
test('addition', () => {
  expect(2 + 2).toMatchSnapshot(); // Overkill!
});

// ✅ Use regular assertion
test('addition', () => {
  expect(2 + 2).toBe(4);
});

// ✅ Use snapshot for complex structure
test('user profile card', () => {
  const card = generateProfileCard(user);
  expect(card).toMatchSnapshot();
});
```

---

## Troubleshooting

### Snapshot Test Fails After Code Change

**Problem**: Changed code, now snapshot test fails

**Solution**:
1. Review the diff carefully
2. If change is intentional: `npm test -- -u`
3. If change is NOT intentional: Fix your code

### Snapshot Files Too Large

**Problem**: Snapshot file is thousands of lines

**Solution**:
- Break into smaller, focused tests
- Test individual components, not entire pages
- Use property matchers for dynamic data

### Snapshot Not Updating

**Problem**: Updated snapshot but test still fails

**Solution**:
```bash
jest --clearCache
npm test -- -u
```

---

## Quick Reference

```javascript
// Basic snapshot
expect(value).toMatchSnapshot();

// Inline snapshot
expect(value).toMatchInlineSnapshot(`expected value`);

// With property matchers
expect(obj).toMatchSnapshot({
  id: expect.any(Number),
  date: expect.any(Date)
});

// Update snapshots
npm test -- -u

// Watch mode
npm test -- --watch
```

---

## Summary

| Aspect | Details |
|--------|---------|
| **What** | Captures output and compares with saved version |
| **When** | UI components, data structures, formatted output |
| **How** | `expect(value).toMatchSnapshot()` |
| **Update** | `npm test -- -u` or press `u` in watch mode |
| **Files** | Saved in `__snapshots__/` directory |
| **Review** | Always review snapshot changes in Git |

---

## Practice Exercise

Try creating your own snapshot tests:

1. Create a function that formats data
2. Write a snapshot test for it
3. Run the test to create the snapshot
4. Change the function slightly
5. See the test fail
6. Update the snapshot with `-u`
7. Review the diff in the snapshot file

Happy Snapshot Testing! 📸
