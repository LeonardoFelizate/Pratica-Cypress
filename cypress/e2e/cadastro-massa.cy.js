import { usuarios } from '../fixtures/usuarios.json';

describe ('Pagina de Login', () => {
    beforeEach(() => {
        cy.visit('https://sweetshop.netlify.app/');
        cy.contains('a', 'Login').click();
    })
    usuarios.forEach(usuario => {
        it('Deve preencher o campo de login e se cadastrar corretamente', () => {
	        cy.get('#exampleInputEmail').clear().type(usuario.email);
	        cy.get('#exampleInputPassword').clear().type(usuario.password);
	        cy.get('button.btn.btn-primary').click();
        })
    })
})