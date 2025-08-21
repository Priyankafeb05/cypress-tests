
describe('//parent child chaining with EACH method ',() => { 
it('login to linkedln ',() =>{

cy.visit('https://rahulshettyacademy.com/seleniumPractise/#/');
cy.get('.products').find('.product').each(($e1, $index, $list) =>{

const textveg=$e1.find('h4.product-name')
textveg.text()

if ( textveg.includes('cashews'))
{
    cy.wrap($e1).find('button').click();


}

});
});
 });
