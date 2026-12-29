module.exports = {
  testEnvironment: 'node',
  transform: { '^.+\\.ts$': 'ts-jest' },
  moduleNameMapper: { '^@(config|shared|modules)/(.*)$': '<rootDir>/src/$1/$2' },
  testMatch: ['**/*.spec.ts', '**/*.e2e-spec.ts'],
};
