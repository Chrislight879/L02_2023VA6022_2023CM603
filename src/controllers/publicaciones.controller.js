const { pool, query } = require('../db');
const asyncHandler = require('../utils/asyncHandler');
const httpError = require('../utils/httpError');

const getAllPublicaciones = asyncHandler(async (req, res) => {
  const { usuarioId } = req.query;

  if (usuarioId) {
    const rows = await query(
      'SELECT * FROM publicaciones WHERE usuarioId = ? ORDER BY publicacionId',
      [usuarioId]
    );
    return res.json(rows);
  }

  const rows = await query('SELECT * FROM publicaciones ORDER BY publicacionId');
  return res.json(rows);
});

const getPublicacionById = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const rows = await query(
    'SELECT * FROM publicaciones WHERE publicacionId = ?',
    [id]
  );

  if (!rows.length) {
    throw httpError(404, 'Publicación no encontrada');
  }

  res.json(rows[0]);
});

const createPublicacion = asyncHandler(async (req, res) => {
  const { titulo, descripcion, usuarioId } = req.body;

  if (!titulo || !descripcion || !usuarioId) {
    throw httpError(400, 'titulo, descripcion y usuarioId son obligatorios');
  }

  const [result] = await pool.execute(
    'INSERT INTO publicaciones (titulo, descripcion, usuarioId) VALUES (?, ?, ?)',
    [titulo, descripcion, usuarioId]
  );

  const rows = await query('SELECT * FROM publicaciones WHERE publicacionId = ?', [result.insertId]);

  res.status(201).json(rows[0]);
});

const updatePublicacion = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { titulo, descripcion, usuarioId } = req.body;

  const [result] = await pool.execute(
    `UPDATE publicaciones
     SET titulo = COALESCE(?, titulo),
         descripcion = COALESCE(?, descripcion),
         usuarioId = COALESCE(?, usuarioId)
     WHERE publicacionId = ?`,
    [titulo ?? null, descripcion ?? null, usuarioId ?? null, id]
  );

  if (!result.affectedRows) {
    throw httpError(404, 'Publicación no encontrada');
  }

  const rows = await query('SELECT * FROM publicaciones WHERE publicacionId = ?', [id]);
  res.json(rows[0]);
});

const deletePublicacion = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const [result] = await pool.execute('DELETE FROM publicaciones WHERE publicacionId = ?', [id]);

  if (!result.affectedRows) {
    throw httpError(404, 'Publicación no encontrada');
  }

  res.json({ message: 'Publicación eliminada' });
});

const getTopPublicacionesPorComentarios = asyncHandler(async (req, res) => {
  const n = Number(req.params.n);

  if (!Number.isInteger(n) || n <= 0) {
    throw httpError(400, 'N debe ser un número entero mayor a 0');
  }

  const rows = await query(
    `SELECT
      p.publicacionId,
      p.titulo,
      COUNT(c.cometarioId) AS cantidadComentarios
     FROM publicaciones p
     LEFT JOIN comentarios c ON c.publicacionId = p.publicacionId
     GROUP BY p.publicacionId, p.titulo
     ORDER BY cantidadComentarios DESC, p.publicacionId ASC
     LIMIT ?`,
    [n]
  );

  res.json(rows);
});

module.exports = {
  getAllPublicaciones,
  getPublicacionById,
  createPublicacion,
  updatePublicacion,
  deletePublicacion,
  getTopPublicacionesPorComentarios
};
