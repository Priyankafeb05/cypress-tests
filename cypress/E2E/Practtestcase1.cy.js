//Login to amazon.in and search for a product and add into the cart

describe('search for a product and add into the cart ',() => { 

    it("serach the laptop ",() =>{
        cy.visit('https://www.amazon.ca/');
     
        cy.get('#twotabsearchtextbox').type('laptop{enter}');
       
    

             cy.get('#a-autoid-1-announce').click();
      




    });


});
























 