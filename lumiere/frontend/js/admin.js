/* ═══════════════════════════════════════════════
   admin.js  —  Panel de administración
════════════════════════════════════════════════ */

async function getFiltered() {
  var month = document.getElementById('filterMonth').value;
  var svc   = document.getElementById('filterService').value;
  var all   = await dbGetAll();
  return all.filter(function(r){
    return (!month || r.date.startsWith(month)) && (!svc || r.service_id === svc);
  });
}

async function renderAdminStats() {
  var now   = new Date();
  var thisM = now.getFullYear() + '-' + String(now.getMonth()+1).padStart(2,'0');
  var all   = await dbGetAll();
  var mRes  = all.filter(function(r){ return r.date.startsWith(thisM); });
  var rev   = mRes.reduce(function(s,r){ return s + Number(r.price); }, 0);
  var today = now.toISOString().split('T')[0];
  var todR  = all.filter(function(r){ return r.date === today; });

  document.getElementById('adminStats').innerHTML =
    _stat('Reservas Este Mes', mRes.length) +
    _stat('Ingresos del Mes',  '<span>$</span>' + rev.toLocaleString()) +
    _stat('Citas Hoy',         todR.length) +
    _stat('Total Histórico',   all.length);
}

function _stat(label, value) {
  return '<div class="stat-card"><div class="stat-label">'+label+'</div><div class="stat-value">'+value+'</div></div>';
}

async function renderTable() {
  var data  = await getFiltered();
  data.sort(function(a,b){ return b.date.localeCompare(a.date) || b.time.localeCompare(a.time); });
  var tbody = document.getElementById('reservasBody');

  if (!data.length) {
    tbody.innerHTML = '<tr><td colspan="7"><div class="no-data">No hay reservas para mostrar.</div></td></tr>';
    return;
  }

  tbody.innerHTML = data.map(function(r){
    var df = new Date(r.date+'T12:00').toLocaleDateString('es-EC',{day:'2-digit',month:'short',year:'numeric'});
    var ph = r.phone ? '<br><span style="color:var(--taupe);font-size:11px">'+r.phone+'</span>' : '';
    return '<tr>'+
      '<td>'+df+'</td>'+
      '<td>'+r.time+'</td>'+
      '<td>'+r.name+ph+'</td>'+
      '<td>'+r.service+'</td>'+
      '<td>$'+r.price+'</td>'+
      '<td><span class="badge confirmed">'+(r.status||'Confirmada')+'</span></td>'+
      '<td><button class="btn-del" onclick="deleteReservation('+r.id+')">✕</button></td>'+
      '</tr>';
  }).join('');
}

async function deleteReservation(id) {
  if (!confirm('¿Eliminar esta reserva?')) return;
  await dbDelete(id);
  await renderAdminStats();
  await renderTable();
  await renderCalendar();
  showToast('Reserva eliminada.', 'error');
}
