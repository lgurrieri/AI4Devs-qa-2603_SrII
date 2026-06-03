/**
 * Feature: Agregar candidato
 *
 * Scenario: Candidato válido se agrega correctamente
 *   Given que el usuario está en el formulario de agregar candidato
 *   When completa los datos obligatorios y envía el formulario
 *   Then se muestra el mensaje de éxito "Candidato añadido con éxito"
 *
 * Scenario: Formulario con email inválido no dispara el envío
 *   Given que el usuario está en el formulario de agregar candidato
 *   When ingresa un email con formato incorrecto e intenta enviar
 *   Then el campo email queda marcado como inválido y el formulario no se envía
 *
 * Scenario: El servidor responde con error 400
 *   Given que el usuario completa el formulario con datos válidos
 *   When el servidor retorna HTTP 400 con un mensaje de error
 *   Then se muestra el mensaje de error al usuario
 */

describe('Feature: Agregar candidato', () => {
  beforeEach(() => {
    cy.visit('/add-candidate');
  });

  it('Scenario: Candidato válido se agrega correctamente', () => {
    cy.fixture('candidate-valid').then((candidate) => {
      cy.intercept('POST', `${Cypress.env('apiUrl')}/candidates`, {
        statusCode: 201,
        body: { id: 99 },
      }).as('postCandidate');

      cy.get('[data-testid="input-firstName"]').type(candidate.firstName);
      cy.get('[data-testid="input-lastName"]').type(candidate.lastName);
      cy.get('[data-testid="input-email"]').type(candidate.email);
      cy.get('[data-testid="input-phone"]').type(candidate.phone);

      cy.get('[data-testid="btn-submit"]').click();

      cy.wait('@postCandidate');
      cy.get('[data-testid="alert-success"]')
        .should('be.visible')
        .and('contain', 'Candidato añadido con éxito');
    });
  });

  it('Scenario: Formulario con email inválido no dispara el envío', () => {
    cy.fixture('candidate-invalid-email').then((candidate) => {
      cy.intercept('POST', `${Cypress.env('apiUrl')}/candidates`).as('postCandidate');

      cy.get('[data-testid="input-firstName"]').type(candidate.firstName);
      cy.get('[data-testid="input-lastName"]').type(candidate.lastName);
      cy.get('[data-testid="input-email"]').type(candidate.email);

      cy.get('[data-testid="btn-submit"]').click();

      // La validación HTML5 del tipo email impide el envío
      cy.get('[data-testid="input-email"]')
        .invoke('prop', 'validity')
        .its('valid')
        .should('be.false');
      cy.get('[data-testid="alert-success"]').should('not.exist');
    });
  });

  it('Scenario: El servidor responde con error 400', () => {
    cy.fixture('candidate-valid').then((candidate) => {
      cy.intercept('POST', `${Cypress.env('apiUrl')}/candidates`, {
        statusCode: 400,
        body: { message: 'El email ya está registrado' },
      }).as('postCandidateError');

      cy.get('[data-testid="input-firstName"]').type(candidate.firstName);
      cy.get('[data-testid="input-lastName"]').type(candidate.lastName);
      cy.get('[data-testid="input-email"]').type(candidate.email);
      cy.get('[data-testid="input-phone"]').type(candidate.phone);

      cy.get('[data-testid="btn-submit"]').click();

      cy.wait('@postCandidateError');
      cy.get('[data-testid="alert-error"]')
        .should('be.visible')
        .and('contain', 'Error al añadir candidato');
    });
  });
});
