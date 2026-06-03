/// <reference types="cypress" />

declare global {
  namespace Cypress {
    interface Chainable {
      /**
       * Navega al tablero de candidatos de una posición.
       */
      visitPositionBoard(positionId: number): Chainable<void>

      /**
       * Realiza una llamada HTTP directa a la API (bypass UI).
       */
      apiRequest(
        method: string,
        path: string,
        body?: Record<string, unknown>
      ): Chainable<Cypress.Response<unknown>>
    }
  }
}

// Navegar al tablero de una posición
Cypress.Commands.add('visitPositionBoard', (positionId: number) => {
  cy.visit(`/positions/${positionId}`)
})

// Llamada directa a la API (bypass UI)
Cypress.Commands.add('apiRequest', (method, path, body?) => {
  return cy.request({
    method,
    url: `${Cypress.env('apiUrl')}${path}`,
    body,
    failOnStatusCode: false,
  })
})
