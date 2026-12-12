
const pool = require('../config/db');

// =====================================================
// BUSCAR USUARIO POR NOMBRE DE USUARIO
// =====================================================

const obtenerPorNombreUsuario = async (nombreUsuario) => {
    const resultado = await pool.query(
        `
        SELECT
            u.id_usuario,
            u.id_persona,
            u.nombre_usuario,
            u.password_hash,
            u.estado AS estado_usuario,
            u.debe_cambiar_clave,
            p.nombres,
            p.apellidos,
            p.correo,
            p.estado AS estado_persona
        FROM usuarios u
        INNER JOIN personas p
            ON u.id_persona = p.id_persona
        WHERE LOWER(u.nombre_usuario) = LOWER($1)
        LIMIT 1
        `,
        [nombreUsuario]
    );

    return resultado.rows[0] || null;
};

// =====================================================
// BUSCAR USUARIO POR IDENTIFICADOR
// UTILIZADO PARA RECUPERAR LA SESION
// =====================================================

const obtenerPorIdUsuario = async (idUsuario) => {
    const resultado = await pool.query(
        `
        SELECT
            u.id_usuario,
            u.id_persona,
            u.nombre_usuario,
            u.estado AS estado_usuario,
            u.debe_cambiar_clave,
            p.nombres,
            p.apellidos,
            p.correo,
            p.estado AS estado_persona
        FROM usuarios u
        INNER JOIN personas p
            ON u.id_persona = p.id_persona
        WHERE u.id_usuario = $1
        LIMIT 1
        `,
        [idUsuario]
    );

    return resultado.rows[0] || null;
};

// =====================================================
// OBTENER ROLES DEL USUARIO
// =====================================================

const obtenerRoles = async (idUsuario) => {
    const resultado = await pool.query(
        `
        SELECT
            r.id_rol,
            r.codigo,
            r.nombre
        FROM usuario_rol ur
        INNER JOIN roles r
            ON ur.id_rol = r.id_rol
        WHERE ur.id_usuario = $1
        AND r.activo = TRUE
        ORDER BY r.nombre
        `,
        [idUsuario]
    );

    return resultado.rows;
};

// =====================================================
// OBTENER PERMISOS DEL USUARIO
// =====================================================

const obtenerPermisos = async (idUsuario) => {
    const resultado = await pool.query(
        `
        SELECT DISTINCT
            p.id_permiso,
            p.codigo,
            p.descripcion
        FROM usuario_rol ur
        INNER JOIN roles r
            ON ur.id_rol = r.id_rol
        INNER JOIN rol_permiso rp
            ON r.id_rol = rp.id_rol
        INNER JOIN permisos p
            ON rp.id_permiso = p.id_permiso
        WHERE ur.id_usuario = $1
        AND r.activo = TRUE
        ORDER BY p.codigo
        `,
        [idUsuario]
    );

    return resultado.rows;
};

// =====================================================
// ACTUALIZAR FECHA DEL ULTIMO ACCESO
// =====================================================

const actualizarUltimoAcceso = async (idUsuario) => {
    await pool.query(
        `
        UPDATE usuarios
        SET ultimo_acceso = CURRENT_TIMESTAMP
        WHERE id_usuario = $1
        `,
        [idUsuario]
    );
};

// =====================================================
// EXPORTAR FUNCIONES
// =====================================================

module.exports = {
    obtenerPorNombreUsuario,
    obtenerPorIdUsuario,
    obtenerRoles,
    obtenerPermisos,
    actualizarUltimoAcceso
};
