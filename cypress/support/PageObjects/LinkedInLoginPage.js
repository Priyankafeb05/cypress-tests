class LinkedInLoginPage {
    visit() {
      cy.visit('https://www.linkedin.com/ ');
    }
    Click()
  {
    cy.get('[data-tracking-control-name="guest_homepage-basic_nav-header-signin"]').click();
    Cypress.on('uncaught:exception', (err, runnable) => {
      // Returning false here prevents Cypress from failing the test
      return false
    })
  }

  
    enterUsername(username) {
      cy.get('#username').type(username);
    }
  
    enterPassword(password) {
      cy.get('#password').type(password);
    }
  
    clickSignIn() {
      cy.get('button[type="submit"]').click();
    }

}

export default new LinkedInLoginPage;




