/* ═══════════════════════════════════════════════
   db.js  —  Capa de datos: Supabase (PostgreSQL)
   Todas las funciones son async/await.
════════════════════════════════════════════════ */

const SUPABASE_URL  = 'https://qalmjftgkxzfwjunxgun.supabase.co';
const SUPABASE_ANON = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFhbG1qZnRna3h6ZndqdW54Z3VuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI0NzE2NDYsImV4cCI6MjA4ODA0NzY0Nn0.c17X9b5SbD7slK-janExvxxK-SqVJZGC-XtxCl3QW60';
const TABLE = 'reservations';

function _h(extra) {
  return Object.assign({
    'Content-Type':  'application/json',
    'apikey':        SUPABASE_ANON,
    'Authorization': 'Bearer ' + SUPABASE_ANON
  }, extra || {});
}
function _u(q) {
  return SUPABASE_URL + '/rest/v1/' + TABLE + (q ? '?' + q : '');
}

/* ── LECTURA ── */
async function dbGetAll() {
  try {
    var r = await fetch(_u('order=date.desc,time.desc'), { headers: _h() });
    var d = await r.json();
    return Array.isArray(d) ? d : [];
  } catch(e) { console.error('[db] getAll:', e); return []; }
}

async function dbGetOccupiedSlots(date) {
  try {
    var r = await fetch(_u('select=time&date=eq.' + date), { headers: _h() });
    var d = await r.json();
    return Array.isArray(d) ? d.map(function(x){ return x.time; }) : [];
  } catch(e) { return []; }
}

async function dbGetBookingMap() {
  try {
    var r = await fetch(_u('select=date'), { headers: _h() });
    var d = await r.json();
    var map = {};
    if (Array.isArray(d)) d.forEach(function(x){ map[x.date] = (map[x.date]||0)+1; });
    return map;
  } catch(e) { return {}; }
}

/* ── ESCRITURA ── */
async function dbInsert(row) {
  try {
    var r = await fetch(_u(), {
      method: 'POST',
      headers: _h({'Prefer':'return=representation'}),
      body: JSON.stringify(row)
    });
    var d = await r.json();
    return Array.isArray(d) ? d[0] : d;
  } catch(e) { console.error('[db] insert:', e); return null; }
}

async function dbUpdate(id, changes) {
  try {
    var r = await fetch(_u('id=eq.' + id), {
      method: 'PATCH',
      headers: _h({'Prefer':'return=representation'}),
      body: JSON.stringify(changes)
    });
    var d = await r.json();
    return Array.isArray(d) ? d[0] : d;
  } catch(e) { return null; }
}

async function dbDelete(id) {
  try {
    await fetch(_u('id=eq.' + id), { method: 'DELETE', headers: _h() });
    return true;
  } catch(e) { return false; }
}

/* ── DEMO (solo si la tabla está vacía) ── */
async function dbSeedDemo() {
  var all = await dbGetAll();
  if (all.length > 0) return;
  var today = new Date().toISOString().split('T')[0];
  var demos = [
    {name:'Ana García',     phone:'+593 98 111 2222', service_id:'corte',    service:'Corte & Peinado',     price:25, date:today, time:'10:00', status:'Confirmada'},
    {name:'María López',    phone:'+593 98 333 4444', service_id:'color',    service:'Coloración Completa', price:60, date:today, time:'11:30', status:'Confirmada'},
    {name:'Sofía Martínez', phone:'',                 service_id:'manicure', service:'Manicure & SPA',      price:18, date:today, time:'14:00', status:'Confirmada'}
  ];
  for (var i = 0; i < demos.length; i++) await dbInsert(demos[i]);
}
