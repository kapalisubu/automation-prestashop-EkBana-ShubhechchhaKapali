 Here's your `README.md` content in proper `.md` format, **excluding Cypress command definitions**, and written to accompany a zip file with your Cypress test project:

---

```markdown
# PrestaShop Iframe Login Test (Cypress)

This Cypress project automates the login process inside an iframe on the [PrestaShop demo website](https://demo.prestashop.com).

The iframe dynamically loads a shop with a separate domain. Cypress `cy.origin()` is used to handle cross-origin interaction and perform login operations inside the iframe.

---

## 📁 Project Structure

```

cypress/
│
├── support/
│   └── commands.js         # Custom Cypress commands (iframe handling)
│
├── Pages/
│   └── LoginPage.js        # Contains `login` and `extractDomain` helper functions
│
└── e2e/
└── login.cy.js  # Main test that visits the iframe and performs login

````

---

## 🧪 Test Summary

- Visits the [PrestaShop demo front](https://demo.prestashop.com/#/en/front)
- Waits for the iframe to load
- Extracts the iframe's `src` domain dynamically
- Switches to the iframe domain using `cy.origin()`
- Performs login with predefined credentials
- Asserts that login is successful

---

## ✅ Login Credentials (Test)

```plaintext
Email: subu@example.com
Password: SecurePass123!
````

---

## 🔧 Required Cypress Version

* Cypress `>=10`
* Ensure `experimentalSessionAndOrigin` is enabled in `cypress.config.js`:

```js
module.exports = {
  experimentalSessionAndOrigin: true,
};
```

---

## 🛠 How to Run

1. Unzip the folder
2. Run Cypress Test Runner:

```bash
npm install
npx cypress open
```

3. Select `login.cy.js` to run the test
---

## 🔐 Notes

* The test handles dynamic iframe URLs and performs cross-origin login using Cypress' `cy.origin()`
* Custom utility functions are placed inside `Pages/LoginPage.js`

---
