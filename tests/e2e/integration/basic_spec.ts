// https://docs.cypress.io/api/introduction/api.html

describe('Homepage', () => {
  it('Shows correct text', () => {
    cy.visit('/')

    cy.contains('h1', 'Vue 3, Vite, TypeScript & Tailwind CSS').should('be.visible')
  })
})

describe('Starter features', () => {
  it('updates and resets reactive state', () => {
    cy.visit('/')
    cy.get('#project-name').type('secure-starter')
    cy.contains('pre', 'secure-starter').should('be.visible')
    cy.contains('button', 'you clicked me 0 times').click()
    cy.contains('button', 'you clicked me 1 times').should('be.visible')
    cy.contains('button', 'clear').click()
    cy.contains('button', 'you clicked me 0 times').should('be.visible')
  })

  it('preserves home, about and missing routes', () => {
    cy.visit('/')
    cy.contains('a', 'another page').click()
    cy.location('pathname').should('eq', '/about')
    cy.contains('h1', 'About').should('be.visible')
    cy.visit('/')
    cy.contains('a', 'does not exist').click()
    cy.contains('h1', 'Not Found.').should('be.visible')
    cy.contains('a', 'home').click()
    cy.location('pathname').should('eq', '/')
  })
})
