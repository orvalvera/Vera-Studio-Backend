# Vera Studio Backend

## Parcial 2 - Programación para internet

Backend del segundo parcial de Programación para Internet.

Incluye autenticación con JWT y CRUD para las colecciones principales del sistema.

Incluye 4 colecciones:

- Servicios (CRUD)
- Proyectos (CRUD)
- Solicitudes (CRUD)
- Users (autenticación)

El CRUD completo del proyecto se implementa en servicios, proyectos y solicitudes. La colección users se utiliza para autenticación (register, login y data con JWT).

## Tecnologías

- Node.js
- Express
- MongoDB Atlas
- Mongoose
- dotenv
- cors
- colors
- express-async-handler
- bcryptjs
- jsonwebtoken

## Estructura

backend/

- config/
- controllers/
- middleware/
- models/
- routes/
- server.js

# Instrucciones de Uso

## Variables de entorno

Crear .env con:

PORT=5001
MONGO_URI=tu_uri_de_mongodb_atlas
NODE_ENV=development
JWT_SECRET=tu_jwt

## Instalación

1. npm install
2. npm run server

Servidor local: http://localhost:5001

## Endpoints

### Servicios

- GET /api/servicios
- GET /api/servicios/:id
- POST /api/servicios (requiere token)
- PUT /api/servicios/:id (requiere token)
- DELETE /api/servicios/:id (requiere token)

### Proyectos

- GET /api/proyectos
- GET /api/proyectos/:id
- POST /api/proyectos (requiere token)
- PUT /api/proyectos/:id (requiere token)
- DELETE /api/proyectos/:id (requiere token)

### Solicitudes

- POST /api/solicitudes
- GET /api/solicitudes (requiere token)
- GET /api/solicitudes/:id (requiere token)
- PUT /api/solicitudes/:id (requiere token)
- DELETE /api/solicitudes/:id (requiere token)

### Users

- POST /api/users/register
- POST /api/users/login
- GET /api/users/data (requiere token)
