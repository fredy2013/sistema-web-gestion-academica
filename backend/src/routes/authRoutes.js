
const express = require('express');

const router = express.Router();

const authController = require('../controllers/authController');
const { verificarToken } = require('../middlewares/authMiddleware');

// =====================================================
// INICIAR SESION
// =====================================================

router.post(
    '/login',
    authController.iniciarSesion
);

// =====================================================
// RECUPERAR SESION ACTUAL
// RUTA PROTEGIDA MEDIANTE JWT
// =====================================================

router.get(
    '/me',
    verificarToken,
    authController.obtenerSesionActual
);

module.exports = router;
