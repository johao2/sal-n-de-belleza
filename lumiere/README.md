# Lumière — Salón de Belleza

Proyecto web completo con landing page, sistema de reservas y panel de administración.

---

## Estructura del proyecto

```
lumiere/
├── frontend/
│   ├── index.html              ← Estructura HTML pura
│   ├── css/
│   │   ├── variables.css       ← Tokens de diseño (colores, fuentes)
│   │   ├── base.css            ← Reset, body, utilidades globales
│   │   ├── nav.css             ← Navegación fija y menú móvil
│   │   ├── hero.css            ← Sección hero con animaciones
│   │   ├── services.css        ← Grid de tarjetas de servicios
│   │   ├── booking.css         ← Formulario, calendario y horarios
│   │   ├── admin.css           ← Panel de administración
│   │   ├── footer.css          ← Pie de página
│   │   ├── components.css      ← Modal y Toast reutilizables
│   │   └── responsive.css      ← Media queries tablet y móvil
│   └── js/
│       ├── config.js           ← Constantes: número WA, catálogo de servicios
│       ├── db.js               ← Capa de datos (localStorage → API futura)
│       ├── services.js         ← Render de tarjetas de servicios
│       ├── calendar.js         ← Calendario personalizado
│       ├── booking.js          ← Lógica de reservas y modal
│       ├── whatsapp.js         ← Construcción del mensaje WA
│       ├── admin.js            ← Panel admin: estadísticas y tabla
│       ├── exports.js          ← Exportar a Excel y PDF
│       ├── ui.js               ← Toast, scroll reveal, menú
│       └── app.js              ← Punto de entrada, inicializa todo
│
└── backend/                    ← API REST (Node.js + Express)
    ├── server.js               ← Punto de entrada
    ├── config.js               ← Variables de entorno
    ├── package.json
    ├── routes/
    │   ├── reservations.js
    │   └── services.js
    ├── controllers/
    │   ├── reservations.js
    │   └── services.js
    ├── models/
    │   └── Reservation.js
    └── middleware/
        └── validate.js
```

---

## Cómo usar el frontend

Abre `frontend/index.html` directamente en el navegador.  
No requiere build ni servidor — funciona con los archivos estáticos.

## Cómo arrancar el backend

```bash
cd backend
npm install
node server.js
# → API disponible en http://localhost:3000
```

## Personalización rápida

| Qué cambiar           | Archivo                      |
|-----------------------|------------------------------|
| Número de WhatsApp    | `frontend/js/config.js`      |
| Servicios y precios   | `frontend/js/config.js`      |
| Colores y fuentes     | `frontend/css/variables.css` |
| Mensaje de WhatsApp   | `frontend/js/whatsapp.js`    |
| Horarios disponibles  | `frontend/js/config.js`      |
