
const authService = require('../services/authService');

// =====================================================
// INICIAR SESION
// =====================================================

const iniciarSesion = async (req, res) => {
    try {
        const { usuario, contrasena } = req.body || {};

        const resultado = await authService.iniciarSesion(
            usuario,
            contrasena
        );

        return res.status(200).json({
            mensaje: 'Inicio de sesión exitoso.',
            token: resultado.token,
            usuario: resultado.usuario
        });

    } catch (error) {
        console.error('Error en autenticación:', error);

        const statusCode = error.statusCode || 500;

        return res.status(statusCode).json({
            mensaje:
                statusCode < 500
                    ? error.message
                    : 'Error interno al procesar el inicio de sesión.'
        });
    }
};

// =====================================================
// RECUPERAR SESION ACTUAL
// =====================================================

const obtenerSesionActual = async (req, res) => {
    try {
        const idUsuario = req.usuarioAutenticado?.sub;

        const usuario = await authService.obtenerSesionActual(
            idUsuario
        );

        return res.status(200).json({
            mensaje: 'Sesión recuperada correctamente.',
            usuario
        });

    } catch (error) {
        console.error('Error al recuperar sesión:', error);

        const statusCode = error.statusCode || 500;

        return res.status(statusCode).json({
            mensaje:
                statusCode < 500
                    ? error.message
                    : 'Error interno al recuperar la sesión.'
        });
    }
};

// =====================================================
// EXPORTAR CONTROLADORES
// =====================================================

module.exports = {
    iniciarSesion,
    obtenerSesionActual
};
