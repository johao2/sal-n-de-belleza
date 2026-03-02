// ═══════════════════════════════════════════════
//  controllers/reservations.js
//  Lógica de negocio para reservas
// ═══════════════════════════════════════════════

const Reservation = require('../models/Reservation');

/** GET /api/reservations  — Listar con filtros opcionales */
function getAll(req, res) {
  const { month, serviceId } = req.query;
  const data = Reservation.findFiltered({ month, serviceId });
  res.json({ ok: true, data });
}

/** GET /api/reservations/slots?date=YYYY-MM-DD */
function getSlots(req, res) {
  const { date } = req.query;
  if (!date) {
    return res.status(400).json({ ok: false, error: 'Se requiere el parámetro date' });
  }
  const occupied = Reservation.getOccupiedSlots(date);
  res.json({ ok: true, date, occupied });
}

/** POST /api/reservations */
function create(req, res) {
  const { name, phone, serviceId, service, price, date, time } = req.body;

  // Validación básica (extendida en middleware/validate.js)
  if (!name || !serviceId || !service || !price || !date || !time) {
    return res.status(400).json({ ok: false, error: 'Faltan campos requeridos' });
  }

  // Verificar que el slot no esté ya ocupado
  const occupied = Reservation.getOccupiedSlots(date);
  if (occupied.includes(time)) {
    return res.status(409).json({ ok: false, error: 'El horario ya está reservado' });
  }

  const reservation = Reservation.create({ name, phone, serviceId, service, price, date, time });
  res.status(201).json({ ok: true, data: reservation });
}

/** DELETE /api/reservations/:id */
function remove(req, res) {
  const deleted = Reservation.delete(req.params.id);
  if (!deleted) {
    return res.status(404).json({ ok: false, error: 'Reserva no encontrada' });
  }
  res.json({ ok: true, message: 'Reserva eliminada' });
}

module.exports = { getAll, getSlots, create, remove };
