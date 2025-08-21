//Login to linkedin.com and reset your password
describe('//Login to linkedin.com and type a message and post it ',() => { 

    it('login to linkedln ',() =>{
        cy.visit('https://www.linkedin.com/');
        cy.wait(4000);
        cy.get('[data-tracking-control-name="guest_homepage-basic_nav-header-signin"]').click();
        Cypress.on('uncaught:exception', (err, runnable) => {
            // Returning false here prevents Cypress from failing the test
            return false
          })
        cy.get('#username').type('T3M3K6@gmail.com');
        cy.get('#password').type(' ******* ');
        cy.wait(2000);
        cy.get('[data-litms-control-urn="login-submit"]').click();
        cy.wait(2000);
    
        cy.get('img.global-nav__me-photo').click();
        cy.visit('https://www.linkedin.com/mypreferences/d');
        cy.wait(2000);
        cy.get('#SIGN_IN_AND_SECURITY').click();
        cy.get('#changePassword').click();


        
       cy.get('[data-test-change-password-form-current-pwd-input]').type(' test123@88 ');
        cy.get('#hueInput_ember43').type(' ********** ');
        cy.get('#hueInput_ember44').type(' ********** ');
        cy.get('#ember46').click();

      //cy.get('.msg-conversation-listitem__participant-names').each(($el) => {
        //if ($el.text().includes('Pankaj Paul')) {
         // cy.wrap($el).click()
        //}
      //})


      

    }) 

 

});