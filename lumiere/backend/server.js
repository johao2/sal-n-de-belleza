// ═══════════════════════════════════════════════
//  server.js  —  Punto de entrada del backend
//  Lumière Salón de Belleza
// ═══════════════════════════════════════════════
//
//  Para arrancar:
//    npm install
//    node server.js
//
// ═══════════════════════════════════════════════

const express = require('express');
const cors    = require('cors');
const config  = require('./config');

const reservationRoutes = require('./routes/reservations');
const serviceRoutes     = require('./routes/services');

const app = express();

// ── Middleware global
app.use(cors({ origin: config.CORS_ORIGIN }));
app.use(express.json());

// ── Rutas
app.use('/api/reservations', reservationRoutes);
app.use('/api/services',     serviceRoutes);

// ── Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// ── Error handler global
app.use((err, req, res, next) => {
  console.error('[server]', err.message);
  res.status(err.status || 500).json({ error: err.message || 'Error interno del servidor' });
});

app.listen(config.PORT, () => {
  console.log(`Lumière API corriendo en http://localhost:${config.PORT}`);
});
