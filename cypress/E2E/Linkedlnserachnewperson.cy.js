describe('//Login to linkedin.com aserach for a new person  ',() => { 
it('login to linkedln ',() =>{
    cy.visit('https://www.linkedin.com/');
    cy.wait(4000);
    cy.get('[data-tracking-control-name="guest_homepage-basic_nav-header-signin"]').click();
    Cypress.on('uncaught:exception', (err, runnable) => {
        // Returning false here prevents Cypress from failing the test
        return false
      })
    cy.get('#username').type('T3M3K6@gmail.com');
    cy.get('#password').type(' ********');
    cy.wait(2000);
 cy.get('[data-litms-control-urn="login-submit"]').click();

cy.get('input[aria-label="Search"]').type('Pankaj Paul{enter}', { force: true });


cy.wait(2000);
 cy.get('button[aria-label="Me"]').click();

 cy.contains('Sign Out').click();

    });
});
