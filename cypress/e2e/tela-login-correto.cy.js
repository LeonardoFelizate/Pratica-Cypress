describe('Página de Login', () => {
  it('Deve inserir e-mail e senha corretamente', () => {
    cy.visit('https://sweetshop.netlify.app/');
    cy.contains('a', 'Login').click();
    cy.login('leo@teste.com', 'senha1234');
  })
})