describe('//Login to linkedin.com , updat the location ',() => { 
it('login to linkedln ',() =>{
    cy.visit('https://www.linkedin.com/');
    cy.wait(4000);
    cy.get('[data-tracking-control-name="guest_homepage-basic_nav-header-signin"]').click();
    Cypress.on('uncaught:exception', (err, runnable) => {
        // Returning false here prevents Cypress from failing the test
        return false
      })
    cy.get('#username').type('T3M3K6@gmail.com');
    cy.get('#password').type('*******');
    cy.wait(2000);
cy.get('[data-litms-control-urn="login-submit"]').click();
cy.wait(2000);
cy.get('img.global-nav__me-photo').click();
cy.visit('https://www.linkedin.com/mypreferences/d');
cy.get('#nameLocationAndIndustry').click();
cy.scrollTo(0, 1000);
cy.get('input[placeholder="Ex: United States"]').scrollIntoView();
cy.get('input[placeholder="Ex: United States"]').clear().type('india',{ force: true });
    
cy.get('input[placeholder="Ex: Toronto"]').clear().type('Delhi',{ force: true }).click();
    cy.get('input[placeholder="Ex: M5H 2N2"]').clear().type('143521',{ force: true }).click();
    cy.get('button[aria-label="Save"]').click();

    


});
});