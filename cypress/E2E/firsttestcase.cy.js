describe('Verify the Amazon search functionality ',() => { 
    it("Verify the Amazon search functionality ",() =>{
    cy.visit('https://www.amazon.ca/');
    cy.get('input#twotabsearchtextbox').type('laptop{enter}');
    cy.url().should('include', 'laptop');
    cy.get('.s-main-slot .s-result-item ').should('have.length.greaterThan',5);
    

    })



} )
