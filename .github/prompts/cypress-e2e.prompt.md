---
mode: agent
description: |
  Genera un test Cypress E2E completo para una feature del LTI ATS.
  Usar cuando se pide "crear test cypress", "generar e2e", "escribir spec cypress" para un endpoint o flujo de la aplicación.
---

# Generar test Cypress E2E para LTI ATS

Soy un agente especializado en generar tests Cypress E2E para el proyecto LTI ATS. Antes de escribir el código:

1. Leo las convenciones del proyecto en [`.github/instructions/qa-cypress.instructions.md`](../instructions/qa-cypress.instructions.md)
2. Reviso si ya existe una carpeta `cypress/` y su estructura actual
3. Identifico qué endpoint o flujo de UI se quiere testear

---

## Feature a testear

${input:feature:¿Qué feature o flujo querés testear? (ej: "agregar un candidato", "mover candidato entre etapas", "ver tablero de posiciones")}

## Tipo de test

${input:type:Tipo de test (ui | api | ambos):ui}

## Casos de prueba a incluir

${input:scenarios:Escenarios a cubrir separados por coma (ej: "happy path, email inválido, candidato duplicado")}

---

## Lo que voy a generar

Dependiendo del input, crearé **uno o más** de los siguientes archivos:

### Si `cypress/` no existe aún — también creo la configuración base:
- `cypress.config.ts`  
- `cypress/support/e2e.ts`  
- `cypress/support/commands.ts`

### Siempre:
- `cypress/e2e/<feature-slug>/<feature-slug>.cy.ts` — spec con escenarios BDD
- `cypress/fixtures/<feature-slug>-valid.json` — datos válidos de prueba
- `cypress/fixtures/<feature-slug>-invalid.json` — datos inválidos (si aplica)

### Formato del spec generado:

```ts
/**
 * Feature: ${feature}
 *
 * Scenario: Happy path — <descripción>
 *   Given ...
 *   When ...
 *   Then ...
 *
 * Scenario: Error — <descripción>
 *   Given ...
 *   When ...
 *   Then ...
 */
describe('Feature: ${feature}', () => {
  beforeEach(() => {
    // setup state via API si es necesario
  })

  it('Scenario: Happy path — ...', () => {
    // Given
    // When
    // Then
  })

  it('Scenario: Error — ...', () => {
    // ...
  })
})
```

### Reglas de generación:
- Selectores en orden: `data-testid` > `aria-*` > `cy.contains()`
- Datos de prueba: siempre desde `cy.fixture()`
- Llamadas de API directas con `cy.apiRequest()` custom command
- Para DnD del tablero Kanban: usar `cy.apiRequest('PUT', ...)` en vez de DnD nativo
- Incluir al menos 1 escenario de error por feature
