const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
    baseUrl: "https://demo.prestashop.com",

    // Increase default timeout
    defaultCommandTimeout: 10000,
    // Increase other timeouts
    pageLoadTimeout: 60000,
    requestTimeout: 10000,
    responseTimeout: 10000,
    // Increase other timeouts
    pageLoadTimeout: 60000,
    requestTimeout: 10000,
    responseTimeout: 10000,
  },
});
