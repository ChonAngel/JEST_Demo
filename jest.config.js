module.exports = {
  // Test environment
  testEnvironment: 'node',

  // Coverage output directory
  coverageDirectory: 'coverage',

  // Collect coverage from these files
  collectCoverageFrom: [
    'src/**/*.js',
    '!src/**/*.test.js',
    '!src/**/*.spec.js'
  ],

  // Coverage thresholds - tests will fail if coverage drops below these
  coverageThreshold: {
    global: {
      branches: 80,
      functions: 80,
      lines: 80,
      statements: 80
    }
  },

  // Coverage reporters
  coverageReporters: [
    'text',           // Console output
    'text-summary',   // Summary in console
    'html',           // HTML report in coverage/
    'lcov'            // For CI/CD tools
  ],

  // Test match patterns
  testMatch: [
    '**/tests/**/*.js',
    '**/__tests__/**/*.js',
    '**/?(*.)+(spec|test).js'
  ]
};
