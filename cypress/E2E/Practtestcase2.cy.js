 //to amzon.in and add two item in the cart and verify the total in the cart is equal to the total of the two items from the home page.

 describe('search for a product and add into the cart ',() => { 

    it("serach the laptop ",() =>{
        cy.visit('https://www.amazon.ca/');
     
        cy.get('#twotabsearchtextbox').type('laptop{enter}');
       
    
             cy.get('#a-autoid-1-announce').click();
             cy.get('#a-autoid-1-announce').click();
         cy.wait(1000);
            
             cy.get('#nav-cart').click()

    

    });


});













