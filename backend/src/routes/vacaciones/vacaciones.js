const express = require('express');
const router = express.Router();
const { mostrarVacaciones } = require ('../../../controllers/vacacionesController')

router.get('/', mostrarVacaciones)

module.exports = router;