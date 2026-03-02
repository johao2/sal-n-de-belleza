// ═══════════════════════════════════════════════
//  controllers/services.js
//  Catálogo de servicios del salón
// ═══════════════════════════════════════════════

const SERVICES = [
  { id:'corte',    name:'Corte & Peinado',      price:25,  duration:'45 min' },
  { id:'color',    name:'Coloración Completa',   price:60,  duration:'2 hrs'  },
  { id:'manicure', name:'Manicure & SPA',        price:18,  duration:'60 min' },
  { id:'pedicure', name:'Pedicure Premium',      price:22,  duration:'75 min' },
  { id:'facial',   name:'Facial Hidratante',     price:45,  duration:'90 min' },
  { id:'keratina', name:'Keratina Premium',      price:90,  duration:'3 hrs'  },
];

/** GET /api/services */
function getAll(req, res) {
  res.json({ ok: true, data: SERVICES });
}

/** GET /api/services/:id */
function getById(req, res) {
  const svc = SERVICES.find(s => s.id === req.params.id);
  if (!svc) return res.status(404).json({ ok: false, error: 'Servicio no encontrado' });
  res.json({ ok: true, data: svc });
}

module.exports = { getAll, getById };
