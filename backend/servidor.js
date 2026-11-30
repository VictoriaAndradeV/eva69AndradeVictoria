const express = require('express');
const cors = require('cors');

const app = express();
const puerto = 3000;

app.use(cors({ origin: 'http://localhost:4200' }));
app.use(express.json());

try {
  app.use('/reservas', require('./controladores/reservas'));
  app.use((error, peticion, respuesta, siguiente) => {
    if (error.type === 'entity.parse.failed') {
      return respuesta.status(400).json({ error: 'El cuerpo de la petición debe ser JSON válido.' });
    }
    siguiente(error);
  });

  app.listen(puerto, (error) => {
    if (error) {
      console.error('No se pudo iniciar el servidor.', error.message);
      process.exitCode = 1;
      return;
    }

    console.log(`Servidor escuchando en http://localhost:${puerto}`);
  });
} catch (error) {
  console.error('No se pudo inicializar la base de datos.', error.message);
  process.exitCode = 1;
}
