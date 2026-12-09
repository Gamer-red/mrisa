const express = require('express');
const router = express.Router();
const { mostrarVacaciones, mostrarHIstorialVacaciones, solicitarVacaiones } = require ('../../../controllers/vacacionesController')

router.get('/', mostrarVacaciones);

router.get('/historial/:id_empleado', mostrarHIstorialVacaciones);

router.post('/solicitarVacaciones' , solicitarVacaiones)

module.exports = router;