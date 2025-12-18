describe('template spec', () => {
  it('passes', () => {
    cy.visit('http://localhost:3000/')

    cy.get('a[href="/category/React"]').click()

    cy.get("h1").should("contain.text", "React")
    
    cy.get('[data-testid="back-btn"]').should("be.visible")
  })
})