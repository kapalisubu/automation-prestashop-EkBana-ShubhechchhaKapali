const { login, extractDomain } = require("./Pages/LoginPage");

describe('PrestaShop Login Test in Iframe with Dynamic Origin', () => {
  it('Logs into PrestaShop front office within iframe', () => {
    // Visit the parent page
    cy.visit('https://demo.prestashop.com/#/en/front');

    cy.wait(5000); // Allow iframe to load

    cy.get('#framelive', { timeout: 10000 })
      .invoke('attr', 'src')
      .then((src) => {
        const originUrl = extractDomain(src);
        cy.origin(originUrl, () => {
          cy.visit('/en/');
          cy.get('.user-info a').contains('Sign in').click();
          cy.get('#login-form input[name="email"]').type('subu@example.com');
          cy.get('#login-form input[name="password"]').type('SecurePass123!');
          cy.get('#login-form button#submit-login').click();

          // Assert login was successful
          cy.get('.account').should('be.visible').and('contain', 'Subu Kapali');
        });
      });
  });
});
