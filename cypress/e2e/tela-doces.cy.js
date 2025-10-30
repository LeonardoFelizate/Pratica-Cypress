describe('Página de Doces', () => {
    beforeEach(() => {
        cy.visit('https://sweetshop.netlify.app/');
        cy.contains('a', 'Sweets').click();
    })
    it('Deve adicionar 3 doces ao carrinho', () => {
        cy.get(':nth-child(2) > :nth-child(1) > .card > .card-footer > .btn').click()
        cy.get(':nth-child(2) > :nth-child(2) > .card > .card-footer > .btn').click()
        cy.get(':nth-child(2) > :nth-child(4) > .card > .card-footer > .btn').click()
        cy.get('a[href="/basket"]').should('contain.text', '3');
    })
})