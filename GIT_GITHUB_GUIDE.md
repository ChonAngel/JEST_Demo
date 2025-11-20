# How to Commit This Project to GitHub

## Step-by-Step Guide to Push Your Jest Project to GitHub

---

## Prerequisites

Before you start, make sure you have:
- ✅ Git installed on your computer
- ✅ GitHub account created
- ✅ Project folder ready (this JEST_Demo folder)

### Check if Git is Installed

```bash
git --version
```

If not installed, download from: https://git-scm.com/downloads

---

## Method 1: Using Command Line (Recommended)

### Step 1: Initialize Git Repository

Open terminal in your project folder and run:

```bash
cd "c:\Users\USER\Desktop\___202511___\Work Shop Nov 25\JEST_Demo"
git init
```

**Output:**
```
Initialized empty Git repository in ...
```

### Step 2: Configure Git (First Time Only)

Set your name and email (replace with your info):

```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

### Step 3: Add Files to Staging

```bash
# Add all files
git add .

# Or add specific files
git add package.json src/ tests/
```

### Step 4: Create First Commit

```bash
git commit -m "Initial commit: Jest Demo project with tests, mocking, and snapshots"
```

**Output:**
```
[main (root-commit) abc1234] Initial commit: Jest Demo project with tests...
 XX files changed, XXX insertions(+)
```

### Step 5: Create GitHub Repository

1. Go to https://github.com
2. Click **"New"** button (green button) or **"+"** → **"New repository"**
3. Fill in details:
   - **Repository name**: `JEST_Demo` (or your preferred name)
   - **Description**: `Jest testing demonstration with unit tests, mocking, and snapshots`
   - **Visibility**:
     - ✅ **Public** (anyone can see)
     - ⚪ **Private** (only you can see)
   - **DO NOT** check "Initialize this repository with a README" (you already have files)
4. Click **"Create repository"**

### Step 6: Connect Local Repository to GitHub

GitHub will show you commands. Use these:

```bash
# Add remote repository (replace YOUR_USERNAME and REPOSITORY_NAME)
git remote add origin https://github.com/YOUR_USERNAME/JEST_Demo.git

# Rename branch to main (if needed)
git branch -M main

# Push to GitHub
git push -u origin main
```

**Example:**
```bash
git remote add origin https://github.com/johndoe/JEST_Demo.git
git branch -M main
git push -u origin main
```

**You'll be prompted for GitHub credentials:**
- Username: Your GitHub username
- Password: Your Personal Access Token (see below if needed)

### Step 7: Verify on GitHub

1. Go to your GitHub repository URL
2. Refresh the page
3. You should see all your files! 🎉

---

## GitHub Personal Access Token (If Required)

If GitHub asks for a password and your regular password doesn't work, you need a Personal Access Token:

### Creating a Personal Access Token

1. Go to GitHub → **Settings** (click your profile picture → Settings)
2. Scroll down → Click **"Developer settings"** (bottom left)
3. Click **"Personal access tokens"** → **"Tokens (classic)"**
4. Click **"Generate new token"** → **"Generate new token (classic)"**
5. Give it a name: "Git Command Line Access"
6. Select scopes:
   - ✅ **repo** (all repo permissions)
7. Click **"Generate token"**
8. **COPY THE TOKEN** (you won't see it again!)
9. Use this token as your password when pushing

---

## Method 2: Using GitHub Desktop (GUI)

### Step 1: Install GitHub Desktop

Download from: https://desktop.github.com/

### Step 2: Sign In to GitHub

1. Open GitHub Desktop
2. File → Options → Sign in to GitHub.com
3. Enter credentials

### Step 3: Add Your Repository

1. File → **Add Local Repository**
2. Browse to your project folder: `C:\Users\USER\Desktop\___202511___\Work Shop Nov 25\JEST_Demo`
3. Click **"Add Repository"**

If it says "This directory does not appear to be a Git repository":
1. Click **"Create a repository"**
2. Keep the name as is
3. Click **"Create Repository"**

### Step 4: Create Initial Commit

1. You'll see all your files listed
2. Add a commit message: "Initial commit: Jest Demo project"
3. Click **"Commit to main"**

### Step 5: Publish to GitHub

1. Click **"Publish repository"** button
2. Choose:
   - Name: `JEST_Demo`
   - Description: `Jest testing demonstration`
   - ✅ Keep code private (uncheck for public)
3. Click **"Publish Repository"**

Done! 🎉

---

## Method 3: Using VS Code (If You Use VS Code)

### Step 1: Open Project in VS Code

```bash
code "c:\Users\USER\Desktop\___202511___\Work Shop Nov 25\JEST_Demo"
```

### Step 2: Initialize Git

1. Click **Source Control** icon (left sidebar, branches icon)
2. Click **"Initialize Repository"**

### Step 3: Stage and Commit

1. Click **"+"** next to "Changes" to stage all files
2. Type commit message: "Initial commit: Jest Demo project"
3. Click **✓** (checkmark) to commit

### Step 4: Publish to GitHub

1. Click **"Publish to GitHub"** button
2. Choose repository name: `JEST_Demo`
3. Choose public or private
4. Click **"Publish"**

Done! 🎉

---

## Common Git Commands Reference

```bash
# Initialize repository
git init

# Check status
git status

# Add files
git add .                    # Add all files
git add file.js              # Add specific file
git add src/                 # Add folder

# Commit changes
git commit -m "Your message"

# View commit history
git log
git log --oneline

# Check remote URL
git remote -v

# Add remote
git remote add origin <url>

# Push to GitHub
git push origin main
git push -u origin main      # First push (set upstream)

# Pull from GitHub
git pull origin main

# Clone repository
git clone <repository-url>

# Create branch
git branch feature-name
git checkout -b feature-name # Create and switch

# Switch branch
git checkout main

# Merge branch
git merge feature-name
```

---

## Updating Your Repository (After Initial Push)

When you make changes and want to update GitHub:

```bash
# Step 1: Check what changed
git status

# Step 2: Add changes
git add .

# Step 3: Commit with message
git commit -m "Add power function tests"

# Step 4: Push to GitHub
git push origin main
```

---

## Important Files to Include

Your repository should include:

✅ **Source Code**
- `src/` folder with all JavaScript files
- `tests/` folder with all test files
- `tests/__snapshots__/` folder with snapshots

✅ **Configuration Files**
- `package.json` - Project dependencies
- `jest.config.js` - Jest configuration
- `.gitignore` - Files to ignore

✅ **Documentation**
- `README.md` - Project description
- `JESTIntegration.md` - Jest setup guide
- `JestMockingGuide.md` - Mocking guide
- `JestSnapshotGuide.md` - Snapshot guide
- `GIT_GITHUB_GUIDE.md` - This file

❌ **Files to Exclude** (already in .gitignore)
- `node_modules/` - Dependencies (too large)
- `coverage/` - Coverage reports (generated)

---

## Your .gitignore File

Your project already has `.gitignore` with:

```
node_modules/
coverage/
.DS_Store
*.log
```

This prevents unnecessary files from being committed.

---

## Create a README.md for GitHub

Let me create a nice README for your project:

Create `README.md` in project root:

```markdown
# Jest Demo Project

A comprehensive demonstration of Jest testing framework with examples of unit tests, mocking, and snapshot testing.

## Features

- ✅ Unit Testing with Jest
- ✅ Code Coverage Reports
- ✅ Mock Functions and Modules
- ✅ Snapshot Testing
- ✅ 100% Test Coverage on Calculator Module

## Project Structure

```
JEST_Demo/
├── src/
│   ├── calculator.js       # Calculator functions
│   ├── stringUtils.js      # String utility functions
│   ├── formatter.js        # Data formatting functions
│   └── userService.js      # User service (for mocking examples)
├── tests/
│   ├── calculator.test.js          # Calculator tests
│   ├── stringUtils.test.js         # String utils tests
│   ├── formatter.snapshot.test.js  # Snapshot tests
│   ├── userService.mock.test.js    # Mocking examples
│   └── __snapshots__/              # Snapshot files
├── package.json
├── jest.config.js
└── Documentation files
```

## Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/JEST_Demo.git

# Navigate to project
cd JEST_Demo

# Install dependencies
npm install
```

## Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage

# Run specific test file
npm test -- calculator.test.js
```

## Test Coverage

Current coverage: **94.73%**

- Calculator module: 100% coverage
- String utils: 90.9% coverage

## Documentation

- [JESTIntegration.md](JESTIntegration.md) - Complete Jest setup guide
- [JestMockingGuide.md](JestMockingGuide.md) - Mocking guide with examples
- [JestSnapshotGuide.md](JestSnapshotGuide.md) - Snapshot testing guide
- [MOCKING_QUICK_START.md](MOCKING_QUICK_START.md) - Quick mocking reference
- [SNAPSHOT_QUICK_START.md](SNAPSHOT_QUICK_START.md) - Quick snapshot reference

## Technologies Used

- **Jest** v30.2.0 - Testing framework
- **Node.js** - Runtime environment
- **JavaScript** - Programming language

## Test Examples

### Unit Tests
```javascript
test('should add two positive numbers', () => {
  expect(add(2, 3)).toBe(5);
});
```

### Mocking
```javascript
const mockFn = jest.fn();
mockFn.mockResolvedValue({ data: 'test' });
```

### Snapshots
```javascript
expect(formatUser(user)).toMatchSnapshot();
```

## Contributing

Feel free to submit issues and enhancement requests!

## License

ISC

## Author

Your Name
```

---

## Complete Git Workflow Example

```bash
# 1. Initialize and first commit
cd "c:\Users\USER\Desktop\___202511___\Work Shop Nov 25\JEST_Demo"
git init
git add .
git commit -m "Initial commit: Jest Demo project"

# 2. Create GitHub repo (on github.com)

# 3. Connect and push
git remote add origin https://github.com/YOUR_USERNAME/JEST_Demo.git
git branch -M main
git push -u origin main

# 4. Future updates
git add .
git commit -m "Add new test cases"
git push origin main
```

---

## Troubleshooting

### Problem: "fatal: remote origin already exists"

**Solution:**
```bash
git remote remove origin
git remote add origin https://github.com/YOUR_USERNAME/JEST_Demo.git
```

### Problem: Authentication failed

**Solution:**
- Use Personal Access Token instead of password
- Or use GitHub Desktop
- Or use SSH keys

### Problem: Permission denied

**Solution:**
```bash
# Check remote URL
git remote -v

# Use HTTPS instead of SSH (or vice versa)
git remote set-url origin https://github.com/YOUR_USERNAME/JEST_Demo.git
```

### Problem: Large files error

**Solution:**
- Make sure `node_modules/` is in `.gitignore`
- Remove from git if already added:
```bash
git rm -r --cached node_modules
git commit -m "Remove node_modules"
```

---

## Quick Reference Card

| Step | Command |
|------|---------|
| Initialize | `git init` |
| Add files | `git add .` |
| Commit | `git commit -m "message"` |
| Add remote | `git remote add origin <url>` |
| Push | `git push -u origin main` |
| Status | `git status` |
| History | `git log --oneline` |

---

## Next Steps After Pushing

1. ✅ Visit your GitHub repository
2. ✅ Add a nice description
3. ✅ Add topics/tags (jest, testing, javascript)
4. ✅ Create a README.md (template above)
5. ✅ Share your repository!

---

Good luck with your Git/GitHub journey! 🚀
```

Save this guide and follow the steps!
