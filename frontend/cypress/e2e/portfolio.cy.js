/* eslint-disable no-undef */
 
describe('Portfolio App E2E', () => {
  it('loads homepage and shows header', () => {
    cy.visit('http://localhost:5173'); // adjust if your dev server runs on another port
    cy.contains('Portfolio').should('be.visible');
    cy.get('nav').should('exist');
    cy.get('a').contains('Home').should('be.visible');
    cy.get('a').contains('Projects').should('be.visible');
    cy.get('a').contains('Contact').should('be.visible');
  });

  it('increments counter button', () => {
    cy.visit('http://localhost:5173');
    cy.get('button').contains(/count/i).click();
    cy.contains('count is 1').should('be.visible');
  });
});