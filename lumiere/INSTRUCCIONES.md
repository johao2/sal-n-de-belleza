# 🚀 Instrucciones de conexión — Lumière + Supabase + Netlify

---

## PASO 1 — Crear la tabla en Supabase (1 minuto)

1. Ve a **supabase.com** → tu proyecto
2. Clic en **SQL Editor** (ícono de terminal en el menú izquierdo)
3. Clic en **New query**
4. Copia y pega todo el contenido de `supabase_setup.sql`
5. Clic en **Run** (o Ctrl+Enter)
6. Debes ver: *"Success. No rows returned"*

✅ Tu base de datos ya está lista.

---

## PASO 2 — Subir a Netlify (2 minutos)

1. Ve a **netlify.com** → crea cuenta gratis con Google
2. En el dashboard, busca el recuadro que dice **"drag and drop your site folder here"**
3. Abre tu carpeta del proyecto, entra a **`frontend/`**
4. Arrastra esa carpeta **`frontend/`** al recuadro de Netlify
5. Netlify te da una URL como `https://lumiere-abc123.netlify.app`

✅ Tu página está publicada en internet.

---

## PASO 3 — Ver y gestionar tus datos

Tienes 2 formas de ver tus reservas:

**Opción A — Desde tu propia página web:**
- Entra a tu URL de Netlify
- Baja hasta la sección **"Panel de Administración"**
- Ahí ves la tabla completa, puedes filtrar y exportar

**Opción B — Desde el panel de Supabase:**
- Ve a supabase.com → tu proyecto
- Clic en **Table Editor** (ícono de tabla)
- Selecciona la tabla **`reservations`**
- Puedes ver, editar y borrar filas directamente

---

## Resumen de archivos editables

| Qué cambiar           | Archivo                        |
|-----------------------|--------------------------------|
| Servicios y precios   | `frontend/js/config.js`        |
| Número de WhatsApp    | `frontend/js/config.js`        |
| Colores / fuentes     | `frontend/css/variables.css`   |
| Mensaje de WhatsApp   | `frontend/js/whatsapp.js`      |

