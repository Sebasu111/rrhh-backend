# RRHH API (Node + Express + Prisma + MySQL)

API RESTful para gestión de Recursos Humanos.

## Tecnologías
- Node.js, Express
- Prisma ORM
- MySQL/MariaDB (Laragon)

## Requisitos
- Node 18+
- MySQL corriendo (Laragon)
- BD creada: rrhh_db

## Setup
1. Clonar el repo
2. `npm install`
3. Crear `.env`:
   DATABASE_URL="mysql://root:@localhost:3306/rrhh_db"
   PORT=4000
4. `npx prisma migrate dev --name init`
5. `npm start`

## Endpoints
- `GET /` → health
- Empleados:
  - `POST /api/employees`
  - `GET /api/employees`
  - `GET /api/employees/:id`
  - `PUT /api/employees/:id`
  - `DELETE /api/employees/:id`
  - `POST /api/employees/:id/assign` { projectId }
  - `POST /api/employees/:id/unassign`
- Proyectos:
  - `POST /api/projects`
  - `GET /api/projects`
  - `GET /api/projects/:id`
  - `PUT /api/projects/:id`

## Notas
- `percentComplete` validado 0..100
- `endDate >= startDate` validado
- `email` de empleado es único
