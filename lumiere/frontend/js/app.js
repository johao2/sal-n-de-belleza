/* ═══════════════════════════════════════════════
   app.js  —  Punto de entrada principal
════════════════════════════════════════════════ */

(function(){
  'use strict';
  window._selSlot = null;

  async function init() {
    var now  = new Date();
    calYear  = now.getFullYear();
    calMonth = now.getMonth();

    // Mostrar loading en tabla mientras carga
    document.getElementById('reservasBody').innerHTML =
      '<tr><td colspan="7"><div class="no-data">Conectando con la base de datos...</div></td></tr>';

    // Sembrar datos demo si la tabla está vacía
    await dbSeedDemo();

    // Renderizado inicial (todo en paralelo para ser más rápido)
    await Promise.all([
      renderServices(),
      renderCalendar(),
      renderAdminStats(),
      renderTable()
    ]);

    populateServiceSelects();
    initScrollReveal();
    initNavScroll();

    // Listeners formulario
    document.getElementById('clientName')
      .addEventListener('input', updateBookBtn);
    document.getElementById('serviceSelect')
      .addEventListener('change', async function(){
        await renderCalendar(); updateBookBtn();
      });

    // Cerrar modal al hacer clic fuera
    document.getElementById('confirmModal')
      .addEventListener('click', function(e){ if(e.target===this) closeModal(); });

    // Filtros admin
    document.getElementById('filterMonth')
      .addEventListener('change', renderTable);
    document.getElementById('filterService')
      .addEventListener('change', renderTable);

    // Mes actual en el filtro admin
    document.getElementById('filterMonth').value =
      now.getFullYear() + '-' + String(now.getMonth()+1).padStart(2,'0');
  }

  // renderServices no necesita async pero debe definirse así por consistencia
  function renderServices() {
    var grid = document.getElementById('servicesGrid');
    if (!grid) return;
    grid.innerHTML = SERVICES.map(function(s){
      return '<div class="service-card" onclick="pickService(\''+s.id+'\')">' +
        '<div class="service-icon">'+s.icon+'</div>' +
        '<div class="service-name">'+s.name+'</div>' +
        '<p class="service-desc">'+s.desc+'</p>' +
        '<div class="service-footer">' +
          '<span class="service-price">$'+s.price+'</span>' +
          '<span class="service-duration">'+s.duration+'</span>' +
        '</div></div>';
    }).join('');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
