# Vera Studio Backend

## Parcial 2 - Programación para internet

Backend de Vera Studio para el proyecto ordinario de Programación para Internet.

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

## Endpoints

### Servicios

- GET /api/servicios
- GET /api/servicios/:id
- POST /api/servicios (requiere token de administrador)
- PUT /api/servicios/:id (requiere token de administrador)
- DELETE /api/servicios/:id (requiere token de administrador)

### Proyectos

- GET /api/proyectos/publicos
- GET /api/proyectos (requiere token de administrador)
- GET /api/proyectos/mis-proyectos (requiere token)
- GET /api/proyectos/:id (requiere token del cliente o administrador)
- POST /api/proyectos (requiere token de administrador)
- PUT /api/proyectos/:id (requiere token de administrador)
- DELETE /api/proyectos/:id (requiere token de administrador)

Los proyectos pueden guardarse con `clienteEmail`, `estado`, `avance`, `fechaEntrega` y `publico`.

- `publico: true` aparece en la landing.
- `publico: false` no aparece en la landing y solo se consulta desde la cuenta del cliente o desde un usuario administrador.

### Solicitudes

- POST /api/solicitudes
- GET /api/solicitudes (requiere token de administrador)
- GET /api/solicitudes/:id (requiere token de administrador)
- PUT /api/solicitudes/:id (requiere token de administrador)
- DELETE /api/solicitudes/:id (requiere token de administrador)

### Users

- POST /api/users/register
- POST /api/users/login
- GET /api/users/data (requiere token)

## Flujo del proyecto

- La landing carga servicios activos desde MongoDB.
- La landing carga proyectos con `publico: true`.
- El formulario principal guarda leads en la colección `solicitudes`.
- La página de cuenta usa JWT para consultar `mis-proyectos`.
- Un proyecto privado se guarda con `publico: false` y `clienteEmail` igual al email del usuario cliente.

Para probar rutas de administrador, crea un usuario normal y cambia su campo `esAdmin` a `true` desde MongoDB Atlas.

## Deployment en Render

- Build command: `npm install`
- Start command: `npm start`
- Root directory: raíz del repositorio `Vera-Studio-Backend`
- Variables de entorno: `MONGO_URI`, `JWT_SECRET` y `FRONTEND_URL`
- URL del backend: `https://vera-studio-backend.onrender.com`

Al abrir la URL principal de Render debe aparecer:

```json
{
  "message": "API de Vera Studio funcionando correctamente"
}
```
