/**
 * Feature: Actualizar etapa de entrevista de un candidato
 *
 * Scenario: Mover candidato a la siguiente etapa retorna 200
 *   Given un candidato con applicationId 1 en etapa "Technical Interview"
 *   When se envía PUT /candidates/1 con la etapa destino válida
 *   Then la respuesta tiene status 200 y devuelve el candidato actualizado
 *
 * Scenario: Solicitud con applicationId inexistente retorna error
 *   Given un candidato con ID 1 existente
 *   When se envía PUT /candidates/1 con un applicationId que no existe
 *   Then la respuesta tiene status 400, 404 o 500
 *
 * Scenario: Solicitud a candidato inexistente retorna error
 *   Given que no existe ningún candidato con ID 9999
 *   When se envía PUT /candidates/9999
 *   Then la respuesta tiene status 400, 404 o 500
 *
 * NOTA: Estos tests requieren el backend y la base de datos en ejecución
 *       con los datos del seed cargados (npm run dev en backend + docker-compose up).
 */

describe('Feature: Actualizar etapa de entrevista de un candidato', () => {
  it('Scenario: Mover candidato a la siguiente etapa retorna 200', () => {
    // candidate 1, application 1: paso de etapa 2 → etapa 3
    cy.apiRequest('PUT', '/candidates/1', {
      applicationId: 1,
      currentInterviewStep: 3,
    }).then((response) => {
      expect(response.status).to.eq(200);
    });
  });

  it('Scenario: Restaurar la etapa original del candidato (cleanup)', () => {
    // Devuelve el candidato 1 a etapa 2 para dejar el seed en estado original
    cy.apiRequest('PUT', '/candidates/1', {
      applicationId: 1,
      currentInterviewStep: 2,
    }).then((response) => {
      expect(response.status).to.eq(200);
    });
  });

  it('Scenario: Solicitud con applicationId inexistente retorna error', () => {
    cy.apiRequest('PUT', '/candidates/1', {
      applicationId: 9999,
      currentInterviewStep: 1,
    }).then((response) => {
      expect(response.status).to.be.oneOf([400, 404, 500]);
    });
  });

  it('Scenario: Solicitud a candidato inexistente retorna error', () => {
    cy.apiRequest('PUT', '/candidates/9999', {
      applicationId: 1,
      currentInterviewStep: 1,
    }).then((response) => {
      expect(response.status).to.be.oneOf([400, 404, 500]);
    });
  });
});
