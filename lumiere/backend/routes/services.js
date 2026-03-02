// ═══════════════════════════════════════════════
//  routes/services.js
// ═══════════════════════════════════════════════

const router = require('express').Router();
const ctrl   = require('../controllers/services');

router.get('/',    ctrl.getAll);
router.get('/:id', ctrl.getById);

module.exports = router;
