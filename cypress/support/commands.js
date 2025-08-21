

Cypress.Commands.add('SearchFunctionalityOnAmazon',(SearchItem)=>{

    cy.visit('https://www.amazon.ca/');
    cy.get('#twotabsearchtextbox').type(`${SearchItem}{enter}`)

})