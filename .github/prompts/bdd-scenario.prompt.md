---
mode: agent
description: |
  Genera un archivo .feature con escenarios BDD/Gherkin para una historia de usuario del LTI ATS.
  Usar cuando se pide "escribir escenarios BDD", "crear feature file", "generar gherkin" para un flujo de la aplicación.
---

# Generar escenarios BDD/Gherkin para LTI ATS

Soy un agente especializado en redactar escenarios BDD en Gherkin para el proyecto LTI ATS. Voy a generar un bloque `Feature` con múltiples `Scenario` listos para usar como documentación ejecutable o para ser traspasados a un archivo `.feature`.

---

## Historia de usuario

${input:story:¿Qué historia de usuario o flujo querés especificar? (ej: "Como reclutador quiero agregar un candidato", "Como reclutador quiero mover un candidato entre etapas de entrevista")}

## Contexto / actor principal

${input:actor:Actor (reclutador | candidato | administrador):reclutador}

## Casos a cubrir

${input:cases:Casos de prueba a incluir separados por coma (ej: "datos válidos, email duplicado, campos obligatorios vacíos")}

---

## Lo que voy a generar

### Archivo `.feature` con estructura Gherkin:

```gherkin
Feature: <nombre de la feature derivado de la historia>
  Como <actor>
  Quiero <acción>
  Para <beneficio>

  Background:
    Given que la base de datos tiene el seed de datos estándar del LTI ATS
    And el backend está corriendo en "http://localhost:3010"
    And el frontend está corriendo en "http://localhost:3000"

  @happy-path
  Scenario: <caso exitoso>
    Given ...
    When ...
    Then ...
    And ...

  @error @validation
  Scenario: <caso de error de validación>
    Given ...
    When ...
    Then ...

  @error @duplicate
  Scenario: <caso de dato duplicado>
    Given ...
    When ...
    Then ...
```

### Además, para cada Scenario genero:
- Tags `@happy-path`, `@error`, `@validation`, `@smoke` según corresponda
- Steps con lenguaje natural claro y **sin ambigüedad técnica**
- Datos de ejemplo en tablas `Examples:` cuando hay múltiples variaciones

---

## Reglas de escritura Gherkin para este proyecto

- **Given** → estado inicial o precondición (no acciones del usuario)
- **When** → acción específica del actor
- **Then** → resultado verificable y observable
- **And / But** → continuación del paso anterior del mismo tipo
- Usar nombres concretos del seed cuando corresponda:
  - Posición: "Senior Full-Stack Engineer" o "Data Scientist"
  - Candidato de ejemplo: "John Doe"
- Evitar detalles de implementación ("hago click en el botón con id='btn-submit'")
- Preferir lenguaje de negocio: "el candidato queda registrado" en vez de "el endpoint devuelve 200"

---

## Datos del seed disponibles para los scenarios

| Entidad    | Datos disponibles                                                     |
|------------|-----------------------------------------------------------------------|
| Positions  | id=1 "Senior Full-Stack Engineer", id=2 "Data Scientist"             |
| Candidates | John Doe, Jane Smith, Carlos García, Maria López, Ana Martínez       |
| Company    | LTI (id=1)                                                           |
| Steps      | CV Review → Technical Interview → Cultural Fit → Offer (flow 1)     |

---

## Salida esperada

El agente entregará:
1. El bloque `Feature` completo listo para copiar en `cypress/e2e/features/<feature-slug>.feature`
2. Una lista de step definitions esquemáticas sugeridas (sin implementación) para `cypress/e2e/steps/<feature-slug>.steps.ts`
3. (Opcional) Comentario con el mapeo sugerido a los endpoints del backend que ejercitan los steps
