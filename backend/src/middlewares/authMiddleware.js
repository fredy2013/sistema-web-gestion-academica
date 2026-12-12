
const jwt = require('jsonwebtoken');

const verificarToken = (req, res, next) => {
    const autorizacion = req.headers.authorization;

    if (!autorizacion || !autorizacion.startsWith('Bearer ')) {
        return res.status(401).json({
            mensaje: 'No existe una sesión válida.'
        });
    }

    const token = autorizacion.split(' ')[1];

    if (!process.env.JWT_SECRET) {
        console.error('No está configurada JWT_SECRET.');

        return res.status(500).json({
            mensaje: 'Error de configuración del servidor.'
        });
    }

    try {
        const usuario = jwt.verify(
            token,
            process.env.JWT_SECRET,
            {
                algorithms: ['HS256']
            }
        );

        req.usuarioAutenticado = usuario;

        next();

    } catch (error) {
        return res.status(401).json({
            mensaje: 'La sesión ha expirado o no es válida.'
        });
    }
};

module.exports = {
    verificarToken
};
