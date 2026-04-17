function notFound(_req, _res, next) {
  const error = new Error('Endpoint no encontrado');
  error.status = 404;
  next(error);
}

function errorHandler(error, _req, res, _next) {
  const status = error.status || 500;
  res.status(status).json({
    error: error.message || 'Error interno del servidor'
  });
}

module.exports = {
  notFound,
  errorHandler
};
