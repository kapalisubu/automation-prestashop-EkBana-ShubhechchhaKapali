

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
  
        cy.get('.no-account a[data-link-action="display-register-form"]').click();
  
           // Select social title (e.g., Mr.)
      cy.get('#field-id_gender-1').check();
  
      // Fill in first name
      cy.get('#field-firstname').type('Subu');
  
      // Fill in last name
      cy.get('#field-lastname').type('Kapali');
  
      // Fill in email
      cy.get('#field-email').type('subu@example.com');
  
      // Fill in password
      cy.get('#field-password').type('SecurePass123!');
  
      // Fill in birthdate (optional)
      cy.get('#field-birthday').type('05/31/1990');
  
      // Check required checkboxes
      cy.get('input[name="psgdpr"]').check();
      cy.get('input[name="customer_privacy"]').check();
  
      // Check optional checkboxes (e.g., newsletter, offers)
      cy.get('input[name="newsletter"]').check();
      cy.get('input[name="optin"]').check();
  
      // Submit the form
      cy.get('button[data-link-action="save-customer"]').click();
  
      // // Verify successful registration (adjust selector based on actual success indicator)
      cy.get('.account').should('be.visible').and('contain', 'Subu Kapali');
        });
      });
  });
});
