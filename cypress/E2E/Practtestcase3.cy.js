//Login to linkedin.com and type a message and post it.

///<reference types ="Cypress"/>
describe('//Login to linkedin.com and type a message and post it ',() => { 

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
        cy.wait(2000);
       cy.get('[type="nav-small-messaging-icon"]').click();
       cy.get('button.msg-conversations-container__compose-btn').click()

       cy.contains('li', 'Pankaj.Paul', { timeout: 10000 }).click({ force: true })
      //cy.get('input.msg-connections-typeahead__search-field').type('Pankaj.Paul{enter}');

      //cy.get('.msg-conversation-listitem__participant-names').each(($el) => {
        //if ($el.text().includes('Pankaj Paul')) {
         // cy.wrap($el).click()
        //}
      //})
      cy.get('div[contenteditable="true"][aria-label="Write a message…"]').type('Hello testing !{enter}', { force: true });
      
      

    }) 

 

});