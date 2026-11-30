const express = require('express');
const router = express.Router();
const{crearInstrumento, mostrarInstrumentos} = require ('../../../controllers/instrumentoController')

router.post ('/Crearinstrumento', crearInstrumento);

router.get('/MostrarInstrumentos', mostrarInstrumentos)

module.exports = router;