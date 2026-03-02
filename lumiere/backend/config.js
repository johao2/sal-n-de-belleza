// ═══════════════════════════════════════════════
//  config.js  —  Variables de entorno
// ═══════════════════════════════════════════════
//  Crea un archivo .env en la raíz del backend
//  con estas variables para producción.
// ═══════════════════════════════════════════════

require('dotenv').config();

module.exports = {
  PORT:        process.env.PORT        || 3000,
  CORS_ORIGIN: process.env.CORS_ORIGIN || '*',
  DB_URL:      process.env.DB_URL      || null,  // PostgreSQL / MongoDB
  WA_NUMBER:   process.env.WA_NUMBER   || '593978999604',
};
