

describe('Checking cyress components/methods',() => {
    it('serching the item',()=>{
     

cy.fixture('example').then((Testdata)=>{

    this.Testdata=Testdata;
   });
    cy.visit('https://www.amazon.ca/');
    cy.get('#twotabsearchtextbox').type(Testdata.serachItem).type('{enter}')






});

});

 
