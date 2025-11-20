// User formatter functions for snapshot testing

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

function formatAddress(address) {
  return `${address.street}, ${address.city}, ${address.state} ${address.zip}`;
}

function generateUserCard(user) {
  return `
<div class="user-card">
  <h2>${user.name}</h2>
  <p class="email">${user.email}</p>
  <span class="badge badge-${user.role.toLowerCase()}">${user.role}</span>
</div>
  `.trim();
}

module.exports = {
  formatUser,
  formatUserList,
  formatAddress,
  generateUserCard
};
