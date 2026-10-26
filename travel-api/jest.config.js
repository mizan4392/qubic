module.exports = {
  moduleFileExtensions: ['js', 'json', 'ts'],
  rootDir: '.',
  testMatch: ['**/src/**/*.spec.ts', '**/test/**/*.spec.ts'],
  transform: {
    '^.+\\.(t|j)s$': ['ts-jest', {
      tsconfig: 'tsconfig.spec.json',
    }],
  },
  transformIgnorePatterns: [
    '/node_modules/(?!.*\\.pnpm.*(@nestjs|rxjs|uuid|uuid-ossp|typeorm|@nestjs\\+typeorm|@nestjs\\+config|@nestjs\\+common|@nestjs\\+core|@nestjs\\+testing|@nestjs\\+platform-express|@nestjs\\+mapped-types|@nestjs\\+swagger|@nestjs\\+testing|@nestjs\\+typeorm@12\\.0\\.2))',
  ],
  collectCoverageFrom: ['src/**/*.(t|j)s', 'test/**/*.(t|j)s'],
  coverageDirectory: 'coverage',
  testEnvironment: 'node',
  moduleNameMapper: {
    '^src/(.*)$': '<rootDir>/src/$1',
  },
}
