/// <reference types="Cypress"/>

import { id } from "common-tags";

describe('dummy API testing ', () =>{


    const baseurl='https://jsonplaceholder.typicode.com';

it('Test the get api',()=>{
cy.request(`${baseurl}/posts`).then((response) =>{
expect(response.status).eq(200)
expect(response.body).to.have.length(100);
});
});
it('Test the POST api',()=>{
cy.request('POST' ,`${baseurl}/posts`,
    {
    title: 'foo',
    body: 'bar',
    userId: 1,
}
).then((response) =>{
expect(response.status).to.eq(201)
expect(response.body).to.have.property('id');
cy.log(response.body);
});
});

it('Update the dat with PUT API',()=>{
cy.request('PUT',`${baseurl}/posts/1`,
{
 title: 'Updatedfoo',
 body: 'bar',
 userId: 1,
}
).then((response)=>{

expect(response.status).to.eq(200);
expect(response.body.title).to.have.eq('Updatedfoo');
 console.log(response.body);
});
});

it('Delete the data with PUT API',()=>{
cy.request('Delete',`${baseurl}/posts/1`,
{
 title: 'Updatedfoo',
}
).then((response)=>{

expect(response.status).to.eq(200);

 
});
});



 });
