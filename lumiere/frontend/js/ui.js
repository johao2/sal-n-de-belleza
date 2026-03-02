/* ═══════════════════════════════════════════════
   ui.js
   Utilidades de interfaz:
   - Toast de notificaciones
   - Scroll reveal con IntersectionObserver
   - Efecto scroll en nav
   - Menú móvil
════════════════════════════════════════════════ */

/* ── Toast ── */
function showToast(msg, type) {
  var t = document.getElementById('toast');
  t.textContent = msg;
  t.className   = 'toast ' + (type || 'success') + ' show';
  setTimeout(function() { t.classList.remove('show'); }, 3400);
}

/* ── Scroll suave al formulario ── */
function scrollToBooking() {
  document.getElementById('reservas').scrollIntoView({ behavior: 'smooth' });
}

/* ── Toggle menú móvil ── */
function toggleMenu() {
  document.getElementById('mobMenu').classList.toggle('open');
}

/* ── IntersectionObserver para animaciones de scroll ── */
function initScrollReveal() {
  // Anima secciones con .reveal, .reveal-left, .reveal-right
  var io = new IntersectionObserver(function(entries) {
    entries.forEach(function(e) {
      if (e.isIntersecting) e.target.classList.add('visible');
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(function(el) {
    io.observe(el);
  });

  // Stagger escalonado en tarjetas de servicios
  var cardIO = new IntersectionObserver(function(entries) {
    entries.forEach(function(e) {
      if (e.isIntersecting) {
        e.target.querySelectorAll('.service-card').forEach(function(c, i) {
          setTimeout(function() {
            c.style.opacity   = '1';
            c.style.transform = 'translateY(0)';
          }, i * 90);
        });
      }
    });
  }, { threshold: 0.05 });

  var grid = document.getElementById('servicesGrid');
  if (grid) cardIO.observe(grid);
}

/* ── Borde del nav al hacer scroll ── */
function initNavScroll() {
  window.addEventListener('scroll', function() {
    document.getElementById('navbar')
      .classList.toggle('scrolled', window.scrollY > 60);
  });
}
