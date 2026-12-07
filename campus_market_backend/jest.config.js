// Export Jest configuration object
module.exports = {
    testEnvironment: 'node', // Specifies that tests run in a Node.js backend environment (not a browser)
    verbose: true, // Enables detailed test results reporting in the terminal
    forceExit: true, // Forces Jest to exit once all tests have finished executing
    clearMocks: true, // Automatically clears mock calls and instances between every test
    resetModules: true // Resets module registry before each test to ensure fresh imports
};
