# Jest Snapshot Testing - Quick Start

## What You Just Did! 🎉

You successfully ran **17 snapshot tests** and created **15 snapshots**!

Check out the snapshot file here:
- [tests/__snapshots__/formatter.snapshot.test.js.snap](tests/__snapshots__/formatter.snapshot.test.js.snap)

## What is Snapshot Testing?

**Simple Explanation:**
- Jest takes a "photo" of your code's output
- Saves it in a file
- Next time you run tests, compares new output to the "photo"
- If different → Test fails
- If same → Test passes

## 5-Step Quick Start

### Step 1: Write a Function

```javascript
function formatUser(user) {
  return {
    name: `${user.firstName} ${user.lastName}`,
    email: user.email.toLowerCase()
  };
}
```

### Step 2: Write a Test

```javascript
test('should format user', () => {
  const user = {
    firstName: 'John',
    lastName: 'Doe',
    email: 'JOHN@EXAMPLE.COM'
  };

  const result = formatUser(user);

  // 🎯 Create snapshot!
  expect(result).toMatchSnapshot();
});
```

### Step 3: Run the Test

```bash
npm test
```

**First run creates the snapshot:**
```
✓ should format user
› 1 snapshot written.
```

### Step 4: Check the Snapshot File

Jest creates `__snapshots__/yourfile.test.js.snap`:

```javascript
exports[`should format user 1`] = `
{
  "email": "john@example.com",
  "name": "John Doe",
}
`;
```

### Step 5: Future Runs

- ✅ Output matches snapshot → Test passes
- ❌ Output different → Test fails
- 🔄 Update snapshot with `npm test -- -u`

---

## Your Practice Files

### 1. Source Code
[src/formatter.js](src/formatter.js) - Functions that format data:
- `formatUser()` - Format user objects
- `formatUserList()` - Format arrays of users
- `formatAddress()` - Format addresses
- `generateUserCard()` - Generate HTML

### 2. Test File
[tests/formatter.snapshot.test.js](tests/formatter.snapshot.test.js) - 17 snapshot tests covering:
- Basic snapshots
- Inline snapshots
- Property matchers (for dynamic data)
- Arrays and nested objects
- HTML snapshots

### 3. Snapshot File
[tests/__snapshots__/formatter.snapshot.test.js.snap](tests/__snapshots__/formatter.snapshot.test.js.snap) - 15 saved snapshots

---

## Try This Now!

### Exercise 1: See a Snapshot Fail

1. **Edit** [src/formatter.js](src/formatter.js:6) line 6
2. **Change** `fullName` to `fullname` (lowercase 'n')
3. **Run** `npm test -- formatter.snapshot.test.js`
4. **See** the test fail with a diff showing the change
5. **Fix** it back or update with `npm test -- -u`

### Exercise 2: Update a Snapshot

1. **Edit** [src/formatter.js](src/formatter.js:6)
2. **Change** format from `"First Last"` to `"Last, First"`
   ```javascript
   fullName: `${user.lastName}, ${user.firstName}`,
   ```
3. **Run** `npm test -- formatter.snapshot.test.js`
4. **See** failures
5. **Update** with `npm test -- formatter.snapshot.test.js -u`
6. **Check** [snapshot file](tests/__snapshots__/formatter.snapshot.test.js.snap) to see changes

### Exercise 3: Create Your Own Snapshot Test

Add this to [tests/formatter.snapshot.test.js](tests/formatter.snapshot.test.js):

```javascript
test('should format my custom user', () => {
  const user = {
    firstName: 'YourName',
    lastName: 'YourLastName',
    email: 'your@email.com',
    age: 25,
    joinDate: '2024-01-01'
  };

  const result = formatUser(user);
  expect(result).toMatchSnapshot();
});
```

Run and see your snapshot created!

---

## Common Commands

```bash
# Run snapshot tests
npm test -- formatter.snapshot.test.js

# Update all snapshots
npm test -- -u

# Update specific test
npm test -- formatter.snapshot.test.js -u

# Watch mode (press 'u' to update)
npm test -- --watch

# View snapshot file
cat tests/__snapshots__/formatter.snapshot.test.js.snap
```

---

## What You Learned

✅ **Basic Snapshots**
```javascript
expect(value).toMatchSnapshot();
```

✅ **Inline Snapshots**
```javascript
expect(value).toMatchInlineSnapshot(`expected`);
```

✅ **Property Matchers** (for dynamic data like timestamps)
```javascript
expect(obj).toMatchSnapshot({
  id: expect.any(Number),
  date: expect.any(Date)
});
```

✅ **Updating Snapshots**
```bash
npm test -- -u
```

---

## Real-World Examples in Your Tests

### Example 1: User Object Snapshot
See [tests/formatter.snapshot.test.js](tests/formatter.snapshot.test.js:11-24)
```javascript
test('should format single user correctly', () => {
  const result = formatUser(user);
  expect(result).toMatchSnapshot();
});
```

### Example 2: HTML Snapshot
See [tests/formatter.snapshot.test.js](tests/formatter.snapshot.test.js:89-100)
```javascript
test('should generate HTML for admin user', () => {
  const html = generateUserCard(user);
  expect(html).toMatchSnapshot();
});
```

### Example 3: Dynamic Data with Property Matchers
See [tests/formatter.snapshot.test.js](tests/formatter.snapshot.test.js:127-145)
```javascript
test('should handle dynamic ID with property matcher', () => {
  const result = formatUser(user); // user.id is random!
  expect(result).toMatchSnapshot({
    id: expect.any(Number) // Matches any number
  });
});
```

---

## When to Use Snapshots

### ✅ Good Use Cases:
- **UI Components** - HTML, JSX, React components
- **API Responses** - JSON structures
- **Configuration Objects** - Complex nested objects
- **Formatted Output** - Text, markdown, reports
- **Data Transformations** - Array/object formatting

### ❌ Not Good For:
- **Simple values** - Use `toBe()` instead
- **Business logic** - Use regular assertions
- **Calculations** - Use `toBe()` for exact values
- **Frequently changing data** - Snapshots get outdated

---

## Best Practices

### 1. Keep Snapshots Small
```javascript
// ❌ Bad: Entire page
expect(wholePage).toMatchSnapshot(); // 1000+ lines

// ✅ Good: Specific component
expect(userCard).toMatchSnapshot();
```

### 2. Name Tests Clearly
```javascript
// ❌ Bad
test('test 1', () => { ... });

// ✅ Good
test('should format user with admin role', () => { ... });
```

### 3. Review Snapshot Changes
```bash
# Always review changes before committing
git diff tests/__snapshots__/
```

### 4. Handle Dynamic Data
```javascript
// ❌ Bad: Random values fail
expect({ id: Math.random(), name: 'Test' }).toMatchSnapshot();

// ✅ Good: Use property matchers
expect({ id: Math.random(), name: 'Test' }).toMatchSnapshot({
  id: expect.any(Number)
});
```

---

## Quick Reference

| Task | Command |
|------|---------|
| **Run tests** | `npm test -- formatter.snapshot.test.js` |
| **Update snapshots** | `npm test -- -u` |
| **Watch mode** | `npm test -- --watch` |
| **Basic snapshot** | `expect(value).toMatchSnapshot()` |
| **Inline snapshot** | `expect(value).toMatchInlineSnapshot()` |
| **Property matcher** | `expect(obj).toMatchSnapshot({ id: expect.any(Number) })` |

---

## Snapshot Test Results Summary

Your tests created:
- ✅ **17 tests passed**
- 📸 **15 snapshots written**
- 📁 **1 snapshot file created**

All snapshot files are in:
```
tests/__snapshots__/
  └── formatter.snapshot.test.js.snap
```

---

## Next Steps

1. ✅ Run `npm test -- formatter.snapshot.test.js` to see tests pass
2. ✅ Open [snapshot file](tests/__snapshots__/formatter.snapshot.test.js.snap) to see saved snapshots
3. 🔄 Try Exercise 1: Make a snapshot fail
4. 🔄 Try Exercise 2: Update a snapshot
5. 🔄 Try Exercise 3: Create your own snapshot test
6. 🔄 Read [JestSnapshotGuide.md](JestSnapshotGuide.md) for complete details

---

## Documentation Files

- 📘 **[JestSnapshotGuide.md](JestSnapshotGuide.md)** - Complete snapshot testing guide
- 🚀 **[SNAPSHOT_QUICK_START.md](SNAPSHOT_QUICK_START.md)** - This file
- 💻 **[src/formatter.js](src/formatter.js)** - Source code to test
- 🧪 **[tests/formatter.snapshot.test.js](tests/formatter.snapshot.test.js)** - Test examples
- 📸 **[tests/__snapshots__/](tests/__snapshots__)** - Saved snapshots

Happy Snapshot Testing! 📸✨
