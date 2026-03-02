// ═══════════════════════════════════════════════
//  middleware/validate.js
//  Valida el body de POST /api/reservations
// ═══════════════════════════════════════════════

const REQUIRED = ['name', 'serviceId', 'service', 'price', 'date', 'time'];

// Formato de fecha YYYY-MM-DD
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
// Formato de hora HH:MM
const TIME_RE = /^\d{2}:\d{2}$/;

function validate(req, res, next) {
  const body = req.body;

  // Campos requeridos
  for (const field of REQUIRED) {
    if (!body[field]) {
      return res.status(400).json({ ok: false, error: `El campo "${field}" es requerido` });
    }
  }

  // Formato de fecha
  if (!DATE_RE.test(body.date)) {
    return res.status(400).json({ ok: false, error: 'Formato de fecha inválido. Use YYYY-MM-DD' });
  }

  // Formato de hora
  if (!TIME_RE.test(body.time)) {
    return res.status(400).json({ ok: false, error: 'Formato de hora inválido. Use HH:MM' });
  }

  // Precio positivo
  if (typeof body.price !== 'number' || body.price <= 0) {
    return res.status(400).json({ ok: false, error: 'El precio debe ser un número positivo' });
  }

  next();
}

module.exports = { validate };
