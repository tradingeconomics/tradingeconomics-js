// in order to make sure we are always testing the local version of the lib
const moduleNameMapper = {
    '^tradingeconomics$': '<rootDir>/tradingeconomics',
};

module.exports = {
    coverageDirectory: 'tests/coverage',
    coveragePathIgnorePatterns: [
        '/node_modules/',
        '/Examples/',
    ],
    projects: [
        {
            displayName: 'unit',
            testMatch: ['<rootDir>/tests/unit/**/*.test.js'],
            moduleNameMapper,
        },
        {
            displayName: 'integration',
            testMatch: ['<rootDir>/tests/*.test.js'],
            moduleNameMapper,
        },
    ],
};
