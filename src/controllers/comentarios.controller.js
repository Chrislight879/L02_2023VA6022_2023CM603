const { pool, query } = require('../db');
const asyncHandler = require('../utils/asyncHandler');
const httpError = require('../utils/httpError');

const getAllComentarios = asyncHandler(async (req, res) => {
  const { publicacionId, usuarioId } = req.query;
  const params = [];
  const conditions = [];

  if (publicacionId) {
    params.push(publicacionId);
    conditions.push('publicacionId = ?');
  }

  if (usuarioId) {
    params.push(usuarioId);
    conditions.push('usuarioId = ?');
  }

  const whereClause = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';

  const rows = await query(
    `SELECT * FROM comentarios
     ${whereClause}
     ORDER BY cometarioId`,
    params
  );

  res.json(rows);
});

const getComentarioById = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const rows = await query(
    'SELECT * FROM comentarios WHERE cometarioId = ?',
    [id]
  );

  if (!rows.length) {
    throw httpError(404, 'Comentario no encontrado');
  }

  res.json(rows[0]);
});

const createComentario = asyncHandler(async (req, res) => {
  const { publicacionId, comentario, usuarioId } = req.body;

  if (!publicacionId || !comentario || !usuarioId) {
    throw httpError(400, 'publicacionId, comentario y usuarioId son obligatorios');
  }

  const [result] = await pool.execute(
    'INSERT INTO comentarios (publicacionId, comentario, usuarioId) VALUES (?, ?, ?)',
    [publicacionId, comentario, usuarioId]
  );

  const rows = await query('SELECT * FROM comentarios WHERE cometarioId = ?', [result.insertId]);

  res.status(201).json(rows[0]);
});

const updateComentario = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { publicacionId, comentario, usuarioId } = req.body;

  const [result] = await pool.execute(
    `UPDATE comentarios
     SET publicacionId = COALESCE(?, publicacionId),
         comentario = COALESCE(?, comentario),
         usuarioId = COALESCE(?, usuarioId)
     WHERE cometarioId = ?`,
    [publicacionId ?? null, comentario ?? null, usuarioId ?? null, id]
  );

  if (!result.affectedRows) {
    throw httpError(404, 'Comentario no encontrado');
  }

  const rows = await query('SELECT * FROM comentarios WHERE cometarioId = ?', [id]);
  res.json(rows[0]);
});

const deleteComentario = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const [result] = await pool.execute('DELETE FROM comentarios WHERE cometarioId = ?', [id]);

  if (!result.affectedRows) {
    throw httpError(404, 'Comentario no encontrado');
  }

  res.json({ message: 'Comentario eliminado' });
});

module.exports = {
  getAllComentarios,
  getComentarioById,
  createComentario,
  updateComentario,
  deleteComentario
};
