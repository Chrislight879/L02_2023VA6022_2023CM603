const express = require('express');
const {
  getAllPublicaciones,
  getPublicacionById,
  createPublicacion,
  updatePublicacion,
  deletePublicacion,
  getTopPublicacionesPorComentarios
} = require('../controllers/publicaciones.controller');

const router = express.Router();

router.get('/', getAllPublicaciones);
router.get('/top/:n', getTopPublicacionesPorComentarios);
router.get('/:id', getPublicacionById);
router.post('/', createPublicacion);
router.put('/:id', updatePublicacion);
router.delete('/:id', deletePublicacion);

module.exports = router;
