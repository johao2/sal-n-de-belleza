// ═══════════════════════════════════════════════
//  models/Reservation.js
//  Esquema de una reserva.
//  Actualmente usa un array en memoria.
//  Para producción: reemplaza por Mongoose/Sequelize.
// ═══════════════════════════════════════════════

// Simulación de base de datos en memoria
// (reemplazar por conexión real en producción)
let store = [];

const Reservation = {
  /** Devuelve todas las reservas */
  findAll() {
    return [...store];
  },

  /** Devuelve reservas filtradas por mes y/o servicio */
  findFiltered({ month, serviceId } = {}) {
    return store.filter(r => {
      const matchMonth   = !month     || r.date.startsWith(month);
      const matchService = !serviceId || r.serviceId === serviceId;
      return matchMonth && matchService;
    });
  },

  /** Crea y guarda una nueva reserva */
  create(data) {
    const reservation = {
      id:        Date.now(),
      name:      data.name,
      phone:     data.phone      || '',
      serviceId: data.serviceId,
      service:   data.service,
      price:     data.price,
      date:      data.date,
      time:      data.time,
      status:    'Confirmada',
      createdAt: new Date().toISOString(),
    };
    store.push(reservation);
    return reservation;
  },

  /** Elimina una reserva por id */
  delete(id) {
    const before = store.length;
    store = store.filter(r => r.id !== Number(id));
    return store.length < before; // true si se eliminó
  },

  /** Devuelve los horarios ya ocupados para una fecha */
  getOccupiedSlots(date) {
    return store
      .filter(r => r.date === date)
      .map(r => r.time);
  },
};

module.exports = Reservation;
