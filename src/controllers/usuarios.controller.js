const { pool, query } = require('../db');
const asyncHandler = require('../utils/asyncHandler');
const httpError = require('../utils/httpError');

const getAllUsuarios = asyncHandler(async (req, res) => {
  const { nombre, apellido, rol } = req.query;
  const params = [];
  const conditions = [];

  if (nombre) {
    params.push(`%${nombre}%`);
    conditions.push('LOWER(u.nombre) LIKE LOWER(?)');
  }

  if (apellido) {
    params.push(`%${apellido}%`);
    conditions.push('LOWER(u.apellido) LIKE LOWER(?)');
  }

  if (rol) {
    params.push(`%${rol}%`);
    conditions.push('LOWER(r.rol) LIKE LOWER(?)');
  }

  const whereClause = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';

  const rows = await query(
    `SELECT
      u.usuarioId,
      u.rolId,
      r.rol,
      u.nombreUsuario,
      u.clave,
      u.nombre,
      u.apellido
     FROM usuarios u
     LEFT JOIN roles r ON r.rolId = u.rolId
     ${whereClause}
     ORDER BY u.usuarioId`,
    params
  );

  res.json(rows);
});

const getUsuarioById = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const rows = await query(
    `SELECT
      u.usuarioId,
      u.rolId,
      r.rol,
      u.nombreUsuario,
      u.clave,
      u.nombre,
      u.apellido
     FROM usuarios u
     LEFT JOIN roles r ON r.rolId = u.rolId
     WHERE u.usuarioId = ?`,
    [id]
  );

  if (!rows.length) {
    throw httpError(404, 'Usuario no encontrado');
  }

  res.json(rows[0]);
});

const createUsuario = asyncHandler(async (req, res) => {
  const { rolId, nombreUsuario, clave, nombre, apellido } = req.body;

  if (!rolId || !nombreUsuario || !clave || !nombre || !apellido) {
    throw httpError(400, 'rolId, nombreUsuario, clave, nombre y apellido son obligatorios');
  }

  const [result] = await pool.execute(
    'INSERT INTO usuarios (rolId, nombreUsuario, clave, nombre, apellido) VALUES (?, ?, ?, ?, ?)',
    [rolId, nombreUsuario, clave, nombre, apellido]
  );

  const rows = await query('SELECT * FROM usuarios WHERE usuarioId = ?', [result.insertId]);

  res.status(201).json(rows[0]);
});

const updateUsuario = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { rolId, nombreUsuario, clave, nombre, apellido } = req.body;

  const [result] = await pool.execute(
    `UPDATE usuarios
     SET rolId = COALESCE(?, rolId),
         nombreUsuario = COALESCE(?, nombreUsuario),
         clave = COALESCE(?, clave),
         nombre = COALESCE(?, nombre),
         apellido = COALESCE(?, apellido)
     WHERE usuarioId = ?`,
    [rolId ?? null, nombreUsuario ?? null, clave ?? null, nombre ?? null, apellido ?? null, id]
  );

  if (!result.affectedRows) {
    throw httpError(404, 'Usuario no encontrado');
  }

  const rows = await query('SELECT * FROM usuarios WHERE usuarioId = ?', [id]);
  res.json(rows[0]);
});

const deleteUsuario = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const [result] = await pool.execute('DELETE FROM usuarios WHERE usuarioId = ?', [id]);

  if (!result.affectedRows) {
    throw httpError(404, 'Usuario no encontrado');
  }

  res.json({ message: 'Usuario eliminado' });
});

module.exports = {
  getAllUsuarios,
  getUsuarioById,
  createUsuario,
  updateUsuario,
  deleteUsuario
};
