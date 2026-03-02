/* ═══════════════════════════════════════════════
   whatsapp.js
   Construcción del mensaje y URL de WhatsApp.
   Edita el template del mensaje aquí.
════════════════════════════════════════════════ */

/**
 * Construye la URL de wa.me con el mensaje pre-llenado.
 * @param {Object} r - Objeto reserva
 * @returns {string} URL completa de WhatsApp
 */
function buildWhatsAppURL(r) {
  var dateF = new Date(r.date + 'T12:00').toLocaleDateString('es-EC', {
    weekday: 'long',
    year:    'numeric',
    month:   'long',
    day:     'numeric'
  });
  var dateCap = dateF.charAt(0).toUpperCase() + dateF.slice(1);

  // Mensaje estructurado con formato WhatsApp (negritas con *)
  var lines = [
    '✨ *Nueva Reserva — Lumière Salón* ✨',
    '',
    '👤 *Cliente:* ' + r.name + (r.phone ? '\n📱 *Teléfono:* ' + r.phone : ''),
    '💆 *Servicio:* ' + r.service,
    '📅 *Fecha:* ' + dateCap,
    '🕐 *Hora:* ' + r.time + ' hrs',
    '💰 *Precio:* $' + r.price + ' USD',
    '',
    '_Por favor confirma mi cita. ¡Muchas gracias!_ 🌸'
  ];

  var message = lines.join('\n');
  return 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(message);
}
