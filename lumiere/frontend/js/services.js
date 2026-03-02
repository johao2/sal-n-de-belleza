/* ═══════════════════════════════════════════════
   services.js
   Renderizado del grid de tarjetas de servicios
════════════════════════════════════════════════ */

/** Pinta las tarjetas de servicios en el DOM */
function renderServices() {
  var grid = document.getElementById('servicesGrid');
  if (!grid) return;

  grid.innerHTML = SERVICES.map(function(s) {
    return [
      '<div class="service-card" onclick="pickService(\'' + s.id + '\')">',
        '<div class="service-icon">' + s.icon + '</div>',
        '<div class="service-name">' + s.name + '</div>',
        '<p class="service-desc">' + s.desc + '</p>',
        '<div class="service-footer">',
          '<span class="service-price">$' + s.price + '</span>',
          '<span class="service-duration">' + s.duration + '</span>',
        '</div>',
      '</div>'
    ].join('');
  }).join('');
}

/** Selecciona un servicio desde una tarjeta y lleva al formulario */
function pickService(id) {
  document.getElementById('serviceSelect').value = id;
  scrollToBooking();
  renderCalendar();
  updateBookBtn();
}

/** Rellena el <select> de servicios y el filtro del admin */
function populateServiceSelects() {
  var sel  = document.getElementById('serviceSelect');
  var fsel = document.getElementById('filterService');

  SERVICES.forEach(function(s) {
    var opt  = '<option value="' + s.id + '">' + s.name + ' — $' + s.price + '</option>';
    var fopt = '<option value="' + s.id + '">' + s.name + '</option>';
    sel.innerHTML  += opt;
    fsel.innerHTML += fopt;
  });
}
