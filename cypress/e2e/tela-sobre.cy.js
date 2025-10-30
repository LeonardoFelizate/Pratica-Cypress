describe('Página de Sobre', () => {
  it('Deve clicar no botão sobre e aparecer as informações', () => {
    cy.visit('https://sweetshop.netlify.app/');
    cy.contains('a', 'About').click();
  })
})