module.exports = {
  testEnvironment: 'jsdom',
  moduleNameMapper: { '\\.(css|s[ac]ss)$': '<rootDir>/test/styleStub.js' },
  setupFilesAfterEnv: ['<rootDir>/test/setup.js'],
};
