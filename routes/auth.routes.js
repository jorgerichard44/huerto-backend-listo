const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');

// Registro y login
router.post('/registro', authController.registrarUsuario);
router.post('/login', authController.loginUsuario);

// CRUD de usuarios (opcional, útil para admin o pruebas)
router.get('/usuarios', authController.obtenerUsuarios);
router.get('/usuarios/:id', authController.obtenerUsuarioPorId);
router.put('/usuarios/:id', authController.actualizarUsuario);
router.delete('/usuarios/:id', authController.eliminarUsuario);

module.exports = router;
