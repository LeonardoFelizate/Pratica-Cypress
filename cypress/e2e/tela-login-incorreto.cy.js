import { faker } from "@faker-js/faker";

describe('Página de Login', () => {
    beforeEach(() => {
        cy.visit('https://sweetshop.netlify.app/');
        cy.contains('a', 'Login').click();
    })

  it('Deve preencher apenas o e-mail', () =>{
    cy.get('#exampleInputEmail').type(faker.internet.email());
    cy.get('button.btn.btn-primary').click();
    cy.contains('Please enter a valid password.').should('be.visible');
  });

  it('Deve preencher apenas a senha', () => {
    cy.get('#exampleInputPassword').type('senha12345');
    cy.get('button.btn.btn-primary').click();
    cy.contains('Please enter a valid email address.').should('be.visible');
  })

  it('Não deve preencher email e nem senha', () => {
    cy.get('button.btn.btn-primary').click();
    cy.contains('Please enter a valid password.').should('be.visible');
    cy.contains('Please enter a valid email address.').should('be.visible');
  })
});
