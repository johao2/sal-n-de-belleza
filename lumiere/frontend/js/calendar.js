/* ═══════════════════════════════════════════════
   calendar.js  —  Calendario mensual personalizado
════════════════════════════════════════════════ */

var calYear, calMonth;

function calNav(dir) {
  calMonth += dir;
  if (calMonth > 11) { calMonth = 0; calYear++; }
  if (calMonth <  0) { calMonth = 11; calYear--; }
  renderCalendar();
}

async function renderCalendar() {
  var todayStr = new Date().toISOString().split('T')[0];
  var selected = document.getElementById('dateInput').value;
  var bookMap  = await dbGetBookingMap();

  document.getElementById('calLabel').textContent = MONTH_NAMES[calMonth] + ' ' + calYear;

  var DOWS = ['Do','Lu','Ma','Mi','Ju','Vi','Sá'];
  var html = DOWS.map(function(d){ return '<div class="cal-dow">'+d+'</div>'; }).join('');

  var firstDow    = new Date(calYear, calMonth, 1).getDay();
  var daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();

  for (var i = 0; i < firstDow; i++) html += '<div class="cal-day cal-empty"></div>';

  for (var d = 1; d <= daysInMonth; d++) {
    var ds  = calYear + '-' + String(calMonth+1).padStart(2,'0') + '-' + String(d).padStart(2,'0');
    var dow = new Date(ds + 'T12:00').getDay();
    var isPast   = ds < todayStr;
    var isClosed = (dow === 0);

    var cls = 'cal-day';
    if (isPast)        cls += ' cal-past';
    else if (isClosed) cls += ' cal-closed';
    if (ds === todayStr) cls += ' cal-today';
    if (ds === selected) cls += ' cal-selected';
    if (bookMap[ds] && !isPast) cls += ' cal-booked';

    var clickable = !isPast && !isClosed;
    var onclick   = clickable ? ' onclick="pickDay(\''+ds+'\')"' : '';
    html += '<div class="'+cls+'"'+onclick+'>'+d+'</div>';
  }

  document.getElementById('calBody').innerHTML = html;
}

async function pickDay(ds) {
  document.getElementById('dateInput').value = ds;
  window._selSlot = null;
  await renderCalendar();
  await renderSlots();
  updateBookBtn();
}
