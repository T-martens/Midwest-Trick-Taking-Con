module.exports = {
  testEnvironment: 'jsdom',
  // style imports are a webpack concern; stub them so components can be imported in tests
  moduleNameMapper: { '\\.(css|s[ac]ss)$': '<rootDir>/test/styleStub.js' },
  setupFilesAfterEnv: ['<rootDir>/test/setup.js'],
};
