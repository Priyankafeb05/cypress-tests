describe('Checking the Dropdown',() => {
    it("click on the dropdown option and select the value",() =>{
        cy.visit('https://www.booking.com/flights/');
        cy.wait(4000);

        cy.get('select[name="sr_cabin_class"]').select('Premium economy');
        cy.get('select[name="sr_cabin_class"]').should('have.value', 'Premium economy');


     });


 });