const express = require('express');
const {
  getAllComentarios,
  getComentarioById,
  createComentario,
  updateComentario,
  deleteComentario
} = require('../controllers/comentarios.controller');

const router = express.Router();

router.get('/', getAllComentarios);
router.get('/:id', getComentarioById);
router.post('/', createComentario);
router.put('/:id', updateComentario);
router.delete('/:id', deleteComentario);

module.exports = router;
