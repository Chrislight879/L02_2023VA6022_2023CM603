const app = require('./app');
const { testConnection } = require('./db');

const PORT = Number(process.env.PORT) || 3000;

(async () => {
  try {
    await testConnection();
    app.listen(PORT, () => {
      console.log(`API ejecutándose en http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Error al conectar con MySQL:', error.message);
    process.exit(1);
  }
})();
