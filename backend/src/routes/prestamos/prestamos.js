const express = require('express');
const router = express.Router();
const {solicitarPrestamo,historialPrestamos,Cambiarestado, obtenerEmpleadosPrestaciones} = require('../../../controllers/presatmosController')

router.post('/solicitarPrestamo', solicitarPrestamo)

router.get('/historial/:id_empleado', historialPrestamos)

router.patch('/historial/:id_prestamos', Cambiarestado)

router.get('/empleados', obtenerEmpleadosPrestaciones);

module.exports = router;