// Simple user service for demonstration
const users = [
  { id: 1, name: 'Alice', email: 'alice@example.com' },
  { id: 2, name: 'Bob', email: 'bob@example.com' }
];

function fetchUser(userId) {
  // Simulate API call with setTimeout
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const user = users.find(u => u.id === userId);
      if (user) {
        resolve(user);
      } else {
        reject(new Error('User not found'));
      }
    }, 100);
  });
}

function getAllUsers() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(users);
    }, 100);
  });
}

function createUser(name, email) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const newUser = {
        id: users.length + 1,
        name,
        email
      };
      users.push(newUser);
      resolve(newUser);
    }, 100);
  });
}

module.exports = {
  fetchUser,
  getAllUsers,
  createUser
};
