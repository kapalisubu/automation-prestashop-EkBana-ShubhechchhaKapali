// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
import 'cypress-iframe'; // adds the iframe() custom command

//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

// Cypress.Commands.add('getIframeBody', (selector) => {
//     return cy
//       .get(selector)
//     //   .its('0.contentDocument.body')
//       .should('not.be.empty')
//       .then(cy.wrap);
//   });

Cypress.Commands.add('navigateToShop', () => {
  cy.visit('https://demo.prestashop.com/#/en/front');
  cy.wait(5000); // Wait for iframe load
  cy.get('#framelive', { timeout: 10000 })
    .invoke('attr', 'src')
    .then((src) => {
      cy.log('Iframe src:', src);
      if (!src || src === 'undefined') {
        throw new Error('Invalid iframe src');
      }
      // Handle relative src
      const shopUrl = src.startsWith('http') ? src : `https://demo.prestashop.com${src.startsWith('/') ? '' : '/'}${src}`;
      cy.visit(shopUrl);
    });
});

