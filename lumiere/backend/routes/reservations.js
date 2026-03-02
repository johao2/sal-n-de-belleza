// ═══════════════════════════════════════════════
//  routes/reservations.js
// ═══════════════════════════════════════════════

const router      = require('express').Router();
const ctrl        = require('../controllers/reservations');
const { validate } = require('../middleware/validate');

router.get('/',       ctrl.getAll);
router.get('/slots',  ctrl.getSlots);
router.post('/',      validate, ctrl.create);
router.delete('/:id', ctrl.remove);

module.exports = router;
