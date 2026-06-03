# Tools 
**IDE**: VSCode with Github Copilot

**Model**: Claude Sonnet 4.6 

# Prompting

## Prompt 1:

/plan Crear Pruebas E2E para la Interfaz "position": 
Debes crear pruebas E2E para verificar los siguientes escenarios:

1. **Carga de la Página de Position:**
* Verifica que el título de la posición se muestra correctamente.
* Verifica que se muestran las columnas correspondientes a cada fase del proceso de contratación.
* Verifica que las tarjetas de los candidatos se muestran en la columna correcta según su fase actual.
2. **Cambio de Fase de un Candidato:**
* Simula el arrastre de una tarjeta de candidato de una columna a otra.
* Verifica que la tarjeta del candidato se mueve a la nueva columna.


## Prompt 2:

Retoma el plan, pero en cada implementación para los specs, déjame revisar antes de implmentar.


## Prompt 3: 

Vuelve a revisar cada item del escenario 1: Carga de la Página de Position y del escenario 2: Cambio de Fase de un Candidato y genera specs en base estos dos escenarios. Limítate a analizar y generar propuestas para lo pedido y no generes specs de escenarios que no te pedí como el caso de la Spec 1 que me propones add-candidate.cy.ts. No implementes ninguna spec sin solicitar mi validación y aprobación.

## Prompt 4: 

Dame las instrucciones para correr los tests de cypress en formato documental. 


Read [](file:///Users/lgurrieri/Documents/TRABAJO/POSSUMUS/CAPACITACIONES/LIDR-AI4Devs/ejercicios/modulo11/AI4Devs-qa-2603_SrII/.github/instructions/qa-cypress.instructions.md#1-1), lines 1 to 80

Read [](file:///Users/lgurrieri/Documents/TRABAJO/POSSUMUS/CAPACITACIONES/LIDR-AI4Devs/ejercicios/modulo11/AI4Devs-qa-2603_SrII/package.json)

Searched for files matching `**/cypress.config.*`, 1 match

Read [](file:///Users/lgurrieri/Documents/TRABAJO/POSSUMUS/CAPACITACIONES/LIDR-AI4Devs/ejercicios/modulo11/AI4Devs-qa-2603_SrII/cypress)

Read [](file:///Users/lgurrieri/Documents/TRABAJO/POSSUMUS/CAPACITACIONES/LIDR-AI4Devs/ejercicios/modulo11/AI4Devs-qa-2603_SrII/cypress.config.ts)

Read [](file:///Users/lgurrieri/Documents/TRABAJO/POSSUMUS/CAPACITACIONES/LIDR-AI4Devs/ejercicios/modulo11/AI4Devs-qa-2603_SrII/cypress/integration)

---

## Cómo ejecutar los tests de Cypress — LTI ATS

### Prerequisitos

Antes de correr cualquier test, los tres servicios deben estar activos:

```bash
# 1. Base de datos
docker-compose up -d

# 2. Backend (puerto 3010)
cd backend && npm run dev

# 3. Frontend (puerto 3000)
cd frontend && npm start
```

---

### Comandos disponibles

Todos se ejecutan desde la **raíz del repositorio**:

| Comando | Descripción |
|---|---|
| `npm run cy:open` | Abre la UI interactiva de Cypress (modo headful) |
| `npm run cy:run` | Corre todos los specs en modo headless (CI) |
| `npm run cy:run:e2e` | Corre únicamente los specs bajo `cypress/integration/**` |

---

### Modo interactivo (recomendado para desarrollo)

```bash
npm run cy:open
```

Abre el Cypress Launchpad. Seleccionar **E2E Testing** → navegador (Chrome/Electron) → elegir un spec de la lista.

---

### Modo headless (CI / línea de comandos)

```bash
# Todos los specs
npm run cy:run

# Solo un archivo específico
npx cypress run --spec "cypress/integration/positions/candidates-by-position.cy.ts"

# Solo una carpeta
npx cypress run --spec "cypress/integration/positions/**"
```

---

### Estructura de specs actuales

```
cypress/integration/
  candidates/
    add-candidate.cy.ts
    update-stage.cy.ts
  positions/
    candidates-by-position.cy.ts
    positions-board.cy.ts
```

---

### Configuración relevante (cypress.config.ts)

| Parámetro | Valor |
|---|---|
| `baseUrl` | `http://localhost:3000` |
| `apiUrl` (env) | `http://localhost:3010` |
| `specPattern` | `cypress/integration/**/*.cy.{ts,js}` |
| `video` | desactivado |
| `screenshotOnRunFailure` | activado |

Los screenshots ante fallo se guardan automáticamente en `cypress/screenshots/`.

---

### Resolución de problemas comunes

| Síntoma | Causa probable | Solución |
|---|---|---|
| `Error: connect ECONNREFUSED 127.0.0.1:3000` | Frontend no está corriendo | `cd frontend && npm start` |
| `Error: connect ECONNREFUSED 127.0.0.1:3010` | Backend no está corriendo | `cd backend && npm run dev` |
| `Cannot find module 'cypress'` | Dependencias no instaladas | `npm install` en la raíz |
| Tests pasan en `cy:open` pero fallan en `cy:run` | Problema de timing | Revisar `cy.wait()` o usar `cy.intercept().as()` |



## Prompt 5: 
