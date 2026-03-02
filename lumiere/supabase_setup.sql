-- ═══════════════════════════════════════════════
--  supabase_setup.sql
--  Ejecuta esto en Supabase → SQL Editor
--  Una sola vez para crear la tabla y permisos
-- ═══════════════════════════════════════════════

-- 1. Crear la tabla de reservas
CREATE TABLE IF NOT EXISTS reservations (
  id          BIGSERIAL PRIMARY KEY,
  name        TEXT        NOT NULL,
  phone       TEXT        DEFAULT '',
  service_id  TEXT        NOT NULL,
  service     TEXT        NOT NULL,
  price       NUMERIC     NOT NULL,
  date        DATE        NOT NULL,
  time        TIME        NOT NULL,
  status      TEXT        DEFAULT 'Confirmada',
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Índice para consultas por fecha (más rápido)
CREATE INDEX IF NOT EXISTS idx_reservations_date ON reservations(date);

-- 3. Habilitar Row Level Security
ALTER TABLE reservations ENABLE ROW LEVEL SECURITY;

-- 4. Política: permitir todo al rol anon (clave pública)
--    Para producción con login: cambia esto por políticas más estrictas
CREATE POLICY "allow_all_anon" ON reservations
  FOR ALL
  TO anon
  USING (true)
  WITH CHECK (true);

-- ✅ Listo. La tabla está creada y conectada al frontend.
