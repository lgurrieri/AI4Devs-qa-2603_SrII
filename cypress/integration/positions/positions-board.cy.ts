/**
 * Feature: Tablero de posiciones
 *
 * Scenario: Se muestra el listado de posiciones disponibles
 *   Given que el sistema tiene posiciones registradas
 *   When el usuario navega a /positions
 *   Then se muestra una tarjeta por cada posición con su título
 *
 * Scenario: Navegar al tablero de una posición concreta
 *   Given que el listado de posiciones está visible
 *   When el usuario hace clic en "Ver proceso" de la posición 1
 *   Then la URL cambia a /positions/1
 *
 * Scenario: Sin posiciones disponibles no se muestra ninguna tarjeta
 *   Given que la API retorna una lista vacía de posiciones
 *   When el usuario navega a /positions
 *   Then no se muestra ninguna tarjeta de posición
 */

describe('Feature: Tablero de posiciones', () => {
  beforeEach(() => {
    cy.intercept('GET', `${Cypress.env('apiUrl')}/positions`, {
      fixture: 'positions-list.json',
    }).as('getPositions');

    cy.visit('/positions');
    cy.wait('@getPositions');
  });

  it('Scenario: Se muestra el listado de posiciones disponibles', () => {
    cy.fixture('positions-list').then((positions) => {
      cy.get(`[data-testid="position-card-${positions[0].id}"]`)
        .should('be.visible')
        .and('contain', positions[0].title);

      cy.get(`[data-testid="position-card-${positions[1].id}"]`)
        .should('be.visible')
        .and('contain', positions[1].title);
    });
  });

  it('Scenario: Navegar al tablero de una posición concreta', () => {
    cy.intercept('GET', `${Cypress.env('apiUrl')}/positions/1/interviewFlow`, {
      fixture: 'interview-flow.json',
    }).as('getInterviewFlow');
    cy.intercept('GET', `${Cypress.env('apiUrl')}/positions/1/candidates`, {
      fixture: 'candidates-by-position.json',
    }).as('getCandidates');

    cy.get('[data-testid="btn-view-position-1"]').click();

    cy.url().should('include', '/positions/1');
  });

  it('Scenario: Sin posiciones disponibles no se muestra ninguna tarjeta', () => {
    cy.intercept('GET', `${Cypress.env('apiUrl')}/positions`, { body: [] }).as(
      'getEmptyPositions'
    );

    cy.visit('/positions');
    cy.wait('@getEmptyPositions');

    cy.get('[data-testid^="position-card-"]').should('not.exist');
  });
});
