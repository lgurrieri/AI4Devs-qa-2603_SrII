# LTI ATS — Copilot Agent Instructions

## Project overview

LTI is an **Applicant Tracking System (ATS)** built as a fullstack monorepo:
- **Backend:** Node.js + Express + TypeScript, ORM Prisma, PostgreSQL
- **Frontend:** React 18 + TypeScript (CRA), Bootstrap 5
- **Infrastructure:** PostgreSQL in Docker (`docker-compose.yml` en raíz)
- **API base URL:** `http://localhost:3010` (dev)
- **Frontend URL:** `http://localhost:3000` (dev)

## Quick start

```bash
# 1. Levantar la base de datos
docker-compose up -d

# 2. Backend
cd backend
npm install
npx prisma migrate dev
npx prisma db seed   # seed con ts-node --transpile-only
npm run dev          # ts-node-dev, puerto 3010

# 3. Frontend (nueva terminal)
cd frontend
npm install
npm start            # puerto 3000
```

> **Problema conocido:** `ts-node` instalado (v9) es incompatible con TypeScript 5. Usar siempre `--transpile-only` o `tsx` para ejecutar scripts `.ts` directamente.

## Key files

| Archivo | Rol |
|---|---|
| [`backend/prisma/schema.prisma`](backend/prisma/schema.prisma) | Modelos de datos (Prisma) |
| [`backend/prisma/seed.ts`](backend/prisma/seed.ts) | Datos de prueba |
| [`backend/src/index.ts`](backend/src/index.ts) | Entry point Express + rutas |
| [`backend/api-spec.yaml`](backend/api-spec.yaml) | OpenAPI 3.0 spec |
| [`backend/src/application/services/`](backend/src/application/services/) | Lógica de negocio |
| [`backend/src/presentation/controllers/`](backend/src/presentation/controllers/) | Controladores Express |
| [`backend/src/domain/models/`](backend/src/domain/models/) | Clases de dominio (wrappean Prisma) |

## API endpoints

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/` | Health check |
| POST | `/candidates` | Crear candidato con educación, experiencia y CV |
| GET | `/candidates/:id` | Obtener candidato por ID |
| PUT | `/candidates/:id` | Actualizar etapa del candidato (`applicationId`, `currentInterviewStep`) |
| POST | `/upload` | Subir archivo CV (multipart/form-data) |
| GET | `/positions` | Listar posiciones visibles |
| GET | `/positions/:id/candidates` | Candidatos de una posición con scores |
| GET | `/positions/:id/interviewflow` | Flujo de entrevistas de la posición |

## Testing

### Tests unitarios (Jest — backend)
```bash
cd backend && npm test
```
- Framework: **Jest 29 + ts-jest**
- Configuración: [`backend/jest.config.js`](backend/jest.config.js)
- Tests en: `backend/src/**/*.test.ts`
- Patrón: un `describe` + un `it` por archivo, happy path únicamente
- Mocking: `jest.mock('@prisma/client')` para la capa de datos; `jest.mock('../../services/...')` en controllers
- Cobertura actual: solo `PUT /candidates/:id` y `GET /positions/:id/candidates`

### Tests E2E / Cypress (pendiente de setup)
- Cypress `^15.16.0` instalado como devDependency en `package.json` raíz
- **No existe** carpeta `cypress/` ni `cypress.config.ts` aún
- Ver [`README.md`](README.md) para instrucciones de setup
- Ver `.github/instructions/qa-cypress.instructions.md` para convenciones BDD/Cypress

## Variables de entorno

| Archivo | Uso |
|---|---|
| `.env` (raíz) | Variables para Docker (`DB_USER`, `DB_PASSWORD`, `DB_NAME`, `DB_PORT`) |
| `backend/.env` | `DATABASE_URL` para Prisma (credenciales locales) |

> `backend/prisma/schema.prisma` tiene la URL hardcodeada como fallback. En nuevas instalaciones verificar que `DATABASE_URL` en `backend/.env` coincide con el `.env` raíz.

## Arquitectura en capas (backend)

```
routes/          → define rutas Express
controllers/     → valida request, llama a services, retorna response
services/        → lógica de negocio, llama a models
domain/models/   → clases de dominio con métodos que usan PrismaClient
```

## Convenciones

- TypeScript estricto en backend; frontend mezcla `.tsx` y `.js`
- No modificar archivos en `frontend/build/` (artefactos de build)
- Los modelos de dominio en `backend/src/domain/models/` wrappean Prisma y no deben usarse directamente fuera de `services/`
- Seeds: ejecutar con `npx ts-node --transpile-only prisma/seed.ts` desde `backend/`
