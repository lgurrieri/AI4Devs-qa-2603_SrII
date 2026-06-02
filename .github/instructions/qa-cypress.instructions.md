---
applyTo: "cypress/**,**/*.cy.ts,**/*.cy.js,**/*.feature,cypress.config.*"
description: |
  Convenciones para tests E2E con Cypress y escenarios BDD/Gherkin en este proyecto LTI ATS.
  Usar cuando se escriben, revisan o generan tests Cypress, specs .cy.ts, archivos .feature o configuración de Cypress.
---

# Convenciones QA — Cypress + BDD + E2E

## Setup de Cypress en este proyecto

### Estructura de carpetas esperada (aún sin crear)
```
cypress/
  integration/
    candidates/
      add-candidate.cy.ts
      update-stage.cy.ts
    positions/
      positions-board.cy.ts
      candidates-by-position.cy.ts
  fixtures/
    candidate.json
    position.json
  support/
    commands.ts
    e2e.ts
cypress.config.ts   ← raíz del repo
```

### Configuración base (`cypress.config.ts`)
```ts
import { defineConfig } from 'cypress'

export default defineConfig({
  e2e: {
    baseUrl: 'http://localhost:3000',
    specPattern: 'cypress/integration/**/*.cy.{ts,js}',
    supportFile: 'cypress/support/e2e.ts',
    video: false,
    screenshotOnRunFailure: true,
    env: {
      apiUrl: 'http://localhost:3010',
    },
  },
})
```

### Scripts a agregar en `package.json` raíz
```json
"cy:open": "cypress open",
"cy:run":  "cypress run",
"cy:run:e2e": "cypress run --spec 'cypress/integration/**/*.cy.ts'"
```

---

## Convenciones BDD / Gherkin

Los escenarios se documentan en **lenguaje Gherkin** dentro de comentarios en el archivo `.cy.ts` o en archivos `.feature` separados (sin cucumber-preprocessor por defecto).

### Formato de descripción en specs Cypress

```ts
/**
 * Feature: Agregar candidato
 *
 * Scenario: Candidato válido se agrega correctamente
 *   Given que el usuario está en el formulario de agregar candidato
 *   When completa los datos obligatorios y envía el formulario
 *   Then el candidato aparece en la lista de candidatos de la posición
 *
 * Scenario: Formulario con email inválido
 *   Given que el usuario está en el formulario
 *   When ingresa un email con formato incorrecto
 *   Then se muestra un mensaje de error de validación
 */
describe('Feature: Agregar candidato', () => {
  it('Scenario: Candidato válido se agrega correctamente', () => { ... })
  it('Scenario: Formulario con email inválido', () => { ... })
})
```

### Reglas de nomenclatura
- `describe` → nombre de Feature: `"Feature: <nombre>"`
- `it` → nombre de Scenario: `"Scenario: <descripción en lenguaje natural>"`
- Fixtures: `candidate-valid.json`, `candidate-invalid-email.json`
- Commands: verbos en camelCase: `cy.fillCandidateForm()`, `cy.dragCandidateToStage()`

---

## Custom Commands obligatorios

Definir en `cypress/support/commands.ts`:

```ts
// Navegar al tablero de posiciones
Cypress.Commands.add('visitPositionBoard', (positionId: number) => {
  cy.visit(`/positions/${positionId}`)
})

// Login / autenticación si se agrega en el futuro
// Cypress.Commands.add('login', (email, password) => { ... })

// Llamada directa a la API (bypass UI)
Cypress.Commands.add('apiRequest', (method, path, body?) => {
  return cy.request({
    method,
    url: `${Cypress.env('apiUrl')}${path}`,
    body,
    failOnStatusCode: false,
  })
})
```

---

## Patrones de interacción con la UI

### Selectores — orden de preferencia
1. `data-testid` atributo (agregar al código React cuando sea posible)
2. `aria-*` atributos (accesibilidad)
3. Texto visible: `cy.contains('Agregar Candidato')`
4. **Nunca** usar clases CSS o selectores frágiles como `div > div:nth-child(2)`

### Drag & Drop (tablero Kanban)
El frontend usa `react-beautiful-dnd`. Para mover candidatos entre etapas:
```ts
// Usar el plugin cypress-real-events o forzar via acción de API
cy.apiRequest('PUT', `/candidates/${candidateId}`, {
  applicationId: appId,
  currentInterviewStep: targetStepId,
})
```
> Para DnD nativo con Cypress, considerar [`@4tw/cypress-drag-drop`](https://github.com/4tw/cypress-drag-drop).

---

## Estrategia de datos de prueba

### Estado conocido de la base de datos (seed)
El seed crea:
- 1 company: `LTI` (id: 1)
- 2 positions: `Senior Full-Stack Engineer` (id: 1), `Data Scientist` (id: 2)  
- Candidatos: `John Doe`, `Jane Smith`, `Carlos García`, `Maria López`, `Ana Martínez`
- 2 interview flows con 3-4 steps cada uno

### Fixtures recomendadas (`cypress/fixtures/`)

```json
// candidate-valid.json
{
  "firstName": "Test",
  "lastName": "User",
  "email": "test.user@example.com",
  "phone": "666111222",
  "educations": [{ "institution": "UBA", "title": "Ingeniería", "startDate": "2015-01-01", "endDate": "2020-12-31" }],
  "workExperiences": [{ "company": "Tech Corp", "position": "Dev", "description": "Dev", "startDate": "2021-01-01", "endDate": "2024-01-01" }],
  "cv": { "filePath": "/uploads/test.pdf", "fileType": "application/pdf" }
}
```

### Limpieza de datos
- Usar `cy.apiRequest()` en `beforeEach` / `afterEach` si la app tiene endpoints de limpieza
- O resetear la DB con `npx prisma migrate reset --force` entre suites de CI

---

## Endpoints de API accesibles en tests

```
GET  /positions                      → lista de posiciones (seed: 2)
GET  /positions/1/candidates         → candidatos de "Senior Full-Stack"
GET  /positions/1/interviewflow      → steps del flujo de entrevistas
PUT  /candidates/:id                 → { applicationId, currentInterviewStep }
POST /candidates                     → crear candidato
GET  /candidates/:id                 → obtener candidato
```
Base URL en tests: `Cypress.env('apiUrl')` → `http://localhost:3010`

---

## Checklist antes de hacer commit de un test Cypress

- [ ] El test tiene comentario Gherkin (Feature/Scenario/Given/When/Then)
- [ ] Usa fixtures para datos en lugar de valores hardcodeados
- [ ] Usa `data-testid` o roles ARIA como selectores
- [ ] Cubre al menos un escenario de error / unhappy path
- [ ] No depende del orden de ejecución de otros tests
- [ ] Limpia o aísla sus datos de prueba
