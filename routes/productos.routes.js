const express = require('express');
const router = express.Router();
const productosController = require('../controllers/productos.controller');

// Resumen del huerto (opcional, tipo dashboard)
router.get('/resumen', productosController.obtenerResumenHuerto);

// CRUD básico
router.get('/', productosController.obtenerProductos);
router.get('/:id', productosController.obtenerProductoPorId);
router.post('/', productosController.crearProducto);
router.put('/:id', productosController.actualizarProducto);
router.delete('/:id', productosController.eliminarProducto);

module.exports = router;
