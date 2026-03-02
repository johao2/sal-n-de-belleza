# Lumière — Backend

Este backend está listo para cuando quieras migrar de localStorage a una base de datos real.

## Stack sugerido
- **Runtime:** Node.js + Express
- **Base de datos:** PostgreSQL o MongoDB
- **Autenticación:** JWT

## Estructura

```
backend/
├── server.js           ← Punto de entrada
├── config.js           ← Variables de entorno
├── routes/
│   ├── reservations.js ← CRUD de reservas
│   └── services.js     ← Catálogo de servicios
├── controllers/
│   ├── reservations.js
│   └── services.js
├── models/
│   └── Reservation.js  ← Esquema de datos
└── middleware/
    └── validate.js     ← Validación de inputs
```

## Endpoints previstos

| Método | Ruta                     | Descripción               |
|--------|--------------------------|---------------------------|
| GET    | /api/reservations        | Listar reservas           |
| POST   | /api/reservations        | Crear reserva             |
| DELETE | /api/reservations/:id    | Eliminar reserva          |
| GET    | /api/reservations/slots  | Slots ocupados por fecha  |
| GET    | /api/services            | Catálogo de servicios     |

## Para activar el backend en el frontend

En `frontend/js/db.js`, reemplaza las funciones de localStorage
por llamadas `fetch()` a estos endpoints.
