describe('Login to linkedin.com and search for a new person and send the request  ',() => { 



    it('login to linkedln ',() =>{

        cy.visit('https://www.linkedin.com/');
        cy.wait(4000);
        cy.get('[data-tracking-control-name="guest_homepage-basic_nav-header-signin"]').click();
        Cypress.on('uncaught:exception', (err, runnable) => {
            // Returning false here prevents Cypress from failing the test
            return false
          })
        cy.get('#username').type('1988priyankapaul@gmail.com');
        cy.get('#password').type('Gladiator@86');
        cy.wait(2000);
        cy.get('[data-litms-control-urn="login-submit"]').click();
        cy.get('[aria-label="Search"]').type('Priya');

        

    });



});