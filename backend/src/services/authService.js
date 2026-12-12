
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const authRepository = require('../repositories/authRepository');

// =====================================================
// CREAR ERRORES CONTROLADOS
// =====================================================

const crearError = (mensaje, codigo) => {
    const error = new Error(mensaje);
    error.statusCode = codigo;
    return error;
};

// =====================================================
// CONSTRUIR INFORMACION PUBLICA DEL USUARIO
// =====================================================

const construirUsuarioAutenticado = (cuenta, roles, permisos) => {
    return {
        id: cuenta.id_usuario,
        idPersona: cuenta.id_persona,
        usuario: cuenta.nombre_usuario,
        nombre: `${cuenta.nombres} ${cuenta.apellidos}`,
        correo: cuenta.correo,
        roles: roles.map(rol => ({
            codigo: rol.codigo,
            nombre: rol.nombre
        })),
        permisos: permisos.map(permiso => permiso.codigo),
        debeCambiarClave: cuenta.debe_cambiar_clave
    };
};

// =====================================================
// INICIAR SESION
// =====================================================

const iniciarSesion = async (usuario, contrasena) => {

    if (
        typeof usuario !== 'string' ||
        usuario.trim() === '' ||
        typeof contrasena !== 'string' ||
        contrasena === ''
    ) {
        throw crearError(
            'Debe proporcionar el usuario y la contraseña.',
            400
        );
    }

    const jwtSecret = process.env.JWT_SECRET;

    if (!jwtSecret) {
        throw new Error(
            'No está configurada la variable JWT_SECRET.'
        );
    }

    // Buscar cuenta en PostgreSQL
    const cuenta = await authRepository.obtenerPorNombreUsuario(
        usuario.trim()
    );

    if (
        !cuenta ||
        cuenta.estado_usuario !== 'ACTIVO' ||
        cuenta.estado_persona !== 'ACTIVO'
    ) {
        throw crearError(
            'Usuario o contraseña incorrectos, o cuenta inactiva.',
            401
        );
    }

    // Verificar contraseña
    const contrasenaCorrecta = await bcrypt.compare(
        contrasena,
        cuenta.password_hash
    );

    if (!contrasenaCorrecta) {
        throw crearError(
            'Usuario o contraseña incorrectos, o cuenta inactiva.',
            401
        );
    }

    // Consultar roles
    const roles = await authRepository.obtenerRoles(
        cuenta.id_usuario
    );

    if (roles.length === 0) {
        throw crearError(
            'La cuenta no tiene ningún rol asignado.',
            403
        );
    }

    // Consultar permisos
    const permisos = await authRepository.obtenerPermisos(
        cuenta.id_usuario
    );

    // Actualizar último acceso
    await authRepository.actualizarUltimoAcceso(
        cuenta.id_usuario
    );

    // Crear información del usuario
    const usuarioAutenticado = construirUsuarioAutenticado(
        cuenta,
        roles,
        permisos
    );

    // Generar JWT
    const token = jwt.sign(
        {
            sub: String(cuenta.id_usuario),
            usuario: cuenta.nombre_usuario,
            roles: roles.map(rol => rol.codigo),
            permisos: permisos.map(permiso => permiso.codigo)
        },
        jwtSecret,
        {
            algorithm: 'HS256',
            expiresIn: '8h'
        }
    );

    return {
        token,
        usuario: usuarioAutenticado
    };
};

// =====================================================
// RECUPERAR SESION ACTUAL
// =====================================================

const obtenerSesionActual = async (idUsuario) => {

    const id = Number(idUsuario);

    if (!Number.isSafeInteger(id) || id <= 0) {
        throw crearError(
            'La identificación de la sesión no es válida.',
            401
        );
    }

    // Consultar nuevamente la cuenta en PostgreSQL
    const cuenta = await authRepository.obtenerPorIdUsuario(id);

    if (
        !cuenta ||
        cuenta.estado_usuario !== 'ACTIVO' ||
        cuenta.estado_persona !== 'ACTIVO'
    ) {
        throw crearError(
            'La cuenta está inactiva o ya no existe.',
            401
        );
    }

    // Consultar roles vigentes
    const roles = await authRepository.obtenerRoles(
        cuenta.id_usuario
    );

    if (roles.length === 0) {
        throw crearError(
            'La cuenta no tiene ningún rol activo.',
            403
        );
    }

    // Consultar permisos vigentes
    const permisos = await authRepository.obtenerPermisos(
        cuenta.id_usuario
    );

    // Devolver información actualizada
    return construirUsuarioAutenticado(
        cuenta,
        roles,
        permisos
    );
};

// =====================================================
// EXPORTAR SERVICIOS
// =====================================================

module.exports = {
    iniciarSesion,
    obtenerSesionActual
};
