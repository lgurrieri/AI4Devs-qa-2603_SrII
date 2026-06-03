/**
 * Feature: Tablero Kanban de candidatos por posición
 *
 * Scenario: El título de la posición se muestra correctamente
 *   Given que se carga la página de detalle de la posición 1
 *   When se obtiene el flujo de entrevistas desde la API
 *   Then se muestra el nombre de la posición en el encabezado
 *
 * Scenario: El tablero muestra las columnas del flujo de entrevistas
 *   Given que se carga el tablero de la posición 1
 *   When se obtienen el flujo de entrevistas y los candidatos del seed
 *   Then se muestra una columna por cada etapa del flujo
 *
 * Scenario: Los candidatos aparecen en su etapa correspondiente
 *   Given que los candidatos tienen distintas etapas asignadas
 *   When se carga el tablero de la posición 1
 *   Then cada candidato aparece en la columna de su etapa actual
 *
 * Scenario: El tablero refleja un candidato movido a nueva etapa
 *   Given que un candidato está en "Initial Screening"
 *   When la API retorna el candidato en "Technical Interview" (estado post-move)
 *   Then el candidato aparece en la columna "Technical Interview" y no en "Initial Screening"
 */

describe('Feature: Tablero Kanban de candidatos por posición', () => {
  beforeEach(() => {
    cy.intercept('GET', `${Cypress.env('apiUrl')}/positions/1/interviewFlow`, {
      fixture: 'interview-flow.json',
    }).as('getInterviewFlow');
    cy.intercept('GET', `${Cypress.env('apiUrl')}/positions/1/candidates`, {
      fixture: 'candidates-by-position.json',
    }).as('getCandidates');

    cy.visitPositionBoard(1);
    cy.wait('@getInterviewFlow');
    cy.wait('@getCandidates');
  });

  it('Scenario: El título de la posición se muestra correctamente', () => {
    cy.fixture('interview-flow').then((data) => {
      cy.get('[data-testid="position-title"]')
        .should('be.visible')
        .and('contain', data.interviewFlow.positionName);
    });
  });

  it('Scenario: El tablero muestra las columnas del flujo de entrevistas', () => {
    cy.get('[data-testid="stage-column-Initial Screening"]').should('be.visible');
    cy.get('[data-testid="stage-column-Technical Interview"]').should('be.visible');
    cy.get('[data-testid="stage-column-Manager Interview"]').should('be.visible');
  });

  it('Scenario: Los candidatos aparecen en su etapa correspondiente', () => {
    // Carlos García (id:3) está en "Initial Screening"
    cy.get('[data-testid="stage-column-Initial Screening"]')
      .find('[data-testid="candidate-card-3"]')
      .should('be.visible')
      .and('contain', 'Carlos García');

    // John Doe (id:1) está en "Technical Interview"
    cy.get('[data-testid="stage-column-Technical Interview"]')
      .find('[data-testid="candidate-card-1"]')
      .should('be.visible')
      .and('contain', 'John Doe');

    // Jane Smith (id:2) está en "Technical Interview"
    cy.get('[data-testid="stage-column-Technical Interview"]')
      .find('[data-testid="candidate-card-2"]')
      .should('be.visible')
      .and('contain', 'Jane Smith');
  });

  it('Scenario: El tablero refleja un candidato movido a nueva etapa', () => {
    // Simula el estado del tablero tras mover a Carlos García de Initial Screening → Technical Interview
    const candidatesAfterMove = [
      { candidateId: 1, fullName: 'John Doe', currentInterviewStep: 'Technical Interview', averageScore: 5, applicationId: 1 },
      { candidateId: 2, fullName: 'Jane Smith', currentInterviewStep: 'Technical Interview', averageScore: 4, applicationId: 3 },
      { candidateId: 3, fullName: 'Carlos García', currentInterviewStep: 'Technical Interview', averageScore: 0, applicationId: 4 },
    ];

    cy.intercept('GET', `${Cypress.env('apiUrl')}/positions/1/candidates`, {
      body: candidatesAfterMove,
    }).as('getCandidatesAfterMove');

    // Recargar el tablero para que use el stub actualizado
    cy.visitPositionBoard(1);
    cy.wait('@getCandidatesAfterMove');

    // Carlos García ahora aparece en Technical Interview
    cy.get('[data-testid="stage-column-Technical Interview"]')
      .find('[data-testid="candidate-card-3"]')
      .should('be.visible')
      .and('contain', 'Carlos García');

    // Y ya no está en Initial Screening
    cy.get('[data-testid="stage-column-Initial Screening"]')
      .find('[data-testid="candidate-card-3"]')
      .should('not.exist');
  });
});
