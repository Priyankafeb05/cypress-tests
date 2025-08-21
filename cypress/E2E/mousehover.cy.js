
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



 // mosuse over code (there are many way first way is ) this used when the test say verfiy the popup is displayed when you mouse over
 
cy.get ('#mousehover'). invoke('show')
cy.contain ('top').click();
cy.url().should('include','top') // chcek the urls includes #top 


// other way normal way if reuirement is normally click on "one option i.e top" wth click  {force :true} we can forcefully click it 
cy.contains('top').click({force:true})

//cy.get('.menu-item').trigger('mouseover'); Cons:this does not physically move the mouse 

// install cypress-real-events
//cy.get('.menu-item').realHover();  This moves the cursor in the browser like a real user.
})
    
    

})



