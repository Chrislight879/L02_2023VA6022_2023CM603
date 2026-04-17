const express = require('express');
const usuariosRoutes = require('./routes/usuarios.routes');
const publicacionesRoutes = require('./routes/publicaciones.routes');
const comentariosRoutes = require('./routes/comentarios.routes');
const { notFound, errorHandler } = require('./middlewares/error.middleware');

const app = express();

app.use(express.json());

app.get('/', (_req, res) => {
  res.json({ message: 'API blogDB activa' });
});

app.use('/usuarios', usuariosRoutes);
app.use('/publicaciones', publicacionesRoutes);
app.use('/comentarios', comentariosRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
