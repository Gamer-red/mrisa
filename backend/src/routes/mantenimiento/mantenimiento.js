const express = require('express');
const router = express.Router();
const {crearMantenimiento, mantenimientoLista,obtenerMantenimientoPorId} = require('../../../controllers/mantenimientoController')

router.post ('/Crearmantenimiento', crearMantenimiento);
router.get('/MantenimientoLista', mantenimientoLista)
router.get('/:id_mantenimiento', obtenerMantenimientoPorId);

module.exports = router;