/* ═══════════════════════════════════════════════
   booking.js  —  Reservas: slots, modal, guardado
════════════════════════════════════════════════ */

async function renderSlots() {
  var date = document.getElementById('dateInput').value;
  var grid = document.getElementById('timeSlotsGrid');

  if (!date) {
    grid.innerHTML = '<p class="slots-placeholder">Selecciona una fecha para ver los horarios.</p>';
    return;
  }

  var dow = new Date(date + 'T12:00').getDay();
  if (dow === 0) {
    grid.innerHTML = '<p class="slots-placeholder" style="color:var(--rose)">⚠ El salón está cerrado los domingos.</p>';
    return;
  }

  var occupied = await dbGetOccupiedSlots(date);
  var maxH     = (dow === 6) ? MAX_HOUR.saturday : MAX_HOUR.weekday;
  var slots    = TIME_SLOTS.filter(function(h){ return h <= maxH; });

  grid.innerHTML = slots.map(function(h){
    var occ = occupied.indexOf(h) > -1;
    return '<div class="time-slot'+(occ?' occupied':'')+'"'+(occ?'':' onclick="pickSlot(\''+h+'\',this)"')+'>'+h+'</div>';
  }).join('');
}

function pickSlot(time, el) {
  document.querySelectorAll('.time-slot.selected').forEach(function(s){ s.classList.remove('selected'); });
  el.classList.add('selected');
  window._selSlot = time;
  updateBookBtn();
}

function updateBookBtn() {
  var ok = document.getElementById('clientName').value.trim()
        && document.getElementById('serviceSelect').value
        && document.getElementById('dateInput').value
        && window._selSlot;
  document.getElementById('bookBtn').disabled = !ok;
}

function openModal() {
  var name  = document.getElementById('clientName').value.trim();
  var phone = document.getElementById('clientPhone').value.trim();
  var sid   = document.getElementById('serviceSelect').value;
  var date  = document.getElementById('dateInput').value;
  var svc   = SERVICES.filter(function(s){ return s.id === sid; })[0];
  var dateF = new Date(date+'T12:00').toLocaleDateString('es-EC',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
  var dc    = dateF.charAt(0).toUpperCase() + dateF.slice(1);

  document.getElementById('modalDetails').innerHTML =
    '<div class="modal-row"><span class="lbl">Cliente</span><span class="val">'+name+'</span></div>'+
    (phone?'<div class="modal-row"><span class="lbl">Teléfono</span><span class="val">'+phone+'</span></div>':'')+
    '<div class="modal-row"><span class="lbl">Servicio</span><span class="val">'+svc.name+'</span></div>'+
    '<div class="modal-row"><span class="lbl">Fecha</span><span class="val">'+dc+'</span></div>'+
    '<div class="modal-row"><span class="lbl">Hora</span><span class="val">'+window._selSlot+' hrs</span></div>'+
    '<div class="modal-row"><span class="lbl">Precio</span><span class="val">$'+svc.price+' USD</span></div>';

  document.getElementById('confirmModal').classList.add('open');
}

function closeModal() {
  document.getElementById('confirmModal').classList.remove('open');
}

async function confirmAndRedirect() {
  var name  = document.getElementById('clientName').value.trim();
  var phone = document.getElementById('clientPhone').value.trim();
  var sid   = document.getElementById('serviceSelect').value;
  var date  = document.getElementById('dateInput').value;
  var svc   = SERVICES.filter(function(s){ return s.id === sid; })[0];

  var row = {
    name:       name,
    phone:      phone,
    service_id: sid,
    service:    svc.name,
    price:      svc.price,
    date:       date,
    time:       window._selSlot,
    status:     'Confirmada'
  };

  showToast('Guardando reserva...', 'success');
  var saved = await dbInsert(row);

  if (!saved) {
    showToast('Error al guardar. Intenta de nuevo.', 'error');
    return;
  }

  await renderCalendar();
  await renderSlots();
  await renderAdminStats();
  await renderTable();
  closeModal();
  showToast('¡Reserva guardada! Redirigiendo a WhatsApp...', 'success');

  setTimeout(function(){ window.open(buildWhatsAppURL(saved), '_blank'); }, 700);

  // Reset form
  document.getElementById('clientName').value  = '';
  document.getElementById('clientPhone').value = '';
  document.getElementById('serviceSelect').value = '';
  document.getElementById('dateInput').value   = '';
  document.getElementById('timeSlotsGrid').innerHTML =
    '<p class="slots-placeholder">Selecciona una fecha para ver los horarios.</p>';
  window._selSlot = null;
  document.getElementById('bookBtn').disabled = true;
  await renderCalendar();
}
