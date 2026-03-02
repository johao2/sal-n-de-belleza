/* ═══════════════════════════════════════════════
   config.js
   Constantes globales del negocio y catálogo
   de servicios. Edita aquí para personalizar.
════════════════════════════════════════════════ */

// Número de WhatsApp (sin +, sin espacios)
const WA_NUMBER = '593978999604';

// Catálogo de servicios
const SERVICES = [
  {
    id:       'corte',
    name:     'Corte & Peinado',
    desc:     'Corte personalizado con diagnóstico capilar y acabado profesional.',
    price:    25,
    duration: '45 min',
    icon:     '✂️'
  },
  {
    id:       'color',
    name:     'Coloración Completa',
    desc:     'Técnicas avanzadas de coloración con productos premium sin daño.',
    price:    60,
    duration: '2 hrs',
    icon:     '🎨'
  },
  {
    id:       'manicure',
    name:     'Manicure & SPA',
    desc:     'Manicure de lujo con exfoliación, hidratación profunda y esmaltado.',
    price:    18,
    duration: '60 min',
    icon:     '💅'
  },
  {
    id:       'pedicure',
    name:     'Pedicure Premium',
    desc:     'Tratamiento completo de pies con baño de parafina y esmaltado gel.',
    price:    22,
    duration: '75 min',
    icon:     '🌸'
  },
  {
    id:       'facial',
    name:     'Facial Hidratante',
    desc:     'Limpieza profunda, tonificación e hidratación con ácido hialurónico.',
    price:    45,
    duration: '90 min',
    icon:     '✨'
  },
  {
    id:       'keratina',
    name:     'Keratina Premium',
    desc:     'Tratamiento alisante de larga duración. Cabello liso, sano y brillante.',
    price:    90,
    duration: '3 hrs',
    icon:     '💎'
  }
];

// Horarios disponibles durante el día
const TIME_SLOTS = [
  '09:00','09:30','10:00','10:30','11:00','11:30',
  '12:00','12:30','13:00','14:00','14:30','15:00',
  '15:30','16:00','16:30','17:00','17:30','18:00','18:30'
];

// Hora máxima según día de la semana
const MAX_HOUR = { weekday: '19:00', saturday: '17:00' };

// Nombres de meses en español
const MONTH_NAMES = [
  'Enero','Febrero','Marzo','Abril','Mayo','Junio',
  'Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'
];
