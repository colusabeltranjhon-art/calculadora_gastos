const express = require('express');
const router = express.Router();

const gastosController = require('../controllers/gastosController');

// FUTURA VERSION: registrar gastos en MySQL
//router.post('/', gastosController.registrarGasto);

// FUTURA VERSION: consultar gastos almacenados
//router.get('/', gastosController.obtenerGastos);

// Endpoint para consultar salarios
router.get("/sueldos", gastosController.listarSueldos);

// Endpoint para consultar categorías
router.get("/categorias", gastosController.listarCategorias);

module.exports = router;
