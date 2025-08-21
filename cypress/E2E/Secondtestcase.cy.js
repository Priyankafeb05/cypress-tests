

describe('Amazon Laptop count ',() => { 
    it("Verify the no oflaptopn on search functionality ",() =>{
    cy.visit('https://www.amazon.ca/s?k=laptop');

    cy.get('.s-main-slot .s-result-item ').should('be.visible').its('length').then((count)=> {
    cy.log('Total laptop',count);

    });
} );
} );
