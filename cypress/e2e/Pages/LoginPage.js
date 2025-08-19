class LoginPage {
  login(email, password) {
    cy.get('#login-form input[name="email"]').type(email);
    cy.get('#login-form input[name="password"]').type(password);
    cy.get('#login-form button#submit-login').click();
    cy.get('.account').should('be.visible');
  }

  register(userData) {
    cy.get('#field-id_gender-1').check(); // Mr.
    cy.get('#field-firstname').type(userData.firstName);
    cy.get('#field-lastname').type(userData.lastName);
    cy.get('#field-email').type(userData.email);
    cy.get('#field-password').type(userData.password);
    cy.get('#field-birthday').type(userData.birthdate);

    cy.get('input[name="psgdpr"]').check();
    cy.get('input[name="customer_privacy"]').check();
    cy.get('input[name="newsletter"]').check();
    cy.get('input[name="optin"]').check();

    cy.get('button[data-link-action="save-customer"]').click();
    cy.get('.account').should('be.visible').and('contain', `${userData.firstName} ${userData.lastName}`);
  }

  logout() {
    cy.get('.logout').click(); // Adjust selector if needed
  }

  // Define extractDomain as a static method
  static extractDomain(url, baseUrl = 'https://demo.prestashop.com') {
    try {
      const parsedUrl = new URL(url, baseUrl);
      return `${parsedUrl.protocol}//${parsedUrl.hostname}`; // e.g., https://lovely-silk.demo.prestashop.com
    } catch (e) {
      cy.log('Error parsing URL:', e.message);
      const match = url.match(/^(?:https?:\/\/)?([^/]+)/i);
      return match ? `https://${match[1]}` : baseUrl;
    }
  }
}

module.exports = { LoginPage, extractDomain: LoginPage.extractDomain };