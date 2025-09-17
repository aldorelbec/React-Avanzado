const express = require('express');
const app = express();
const port = 3000; // Puedes usar el puerto que desees, 3000 es el estándar

// Define un endpoint para la ruta raíz ('/')
app.get('/', (req, res) => {
  res.send('¡Hola Mundo desde Express!');
});

// Inicia el servidor
app.listen(port, () => {
  console.log(`Servidor Express corriendo en http://localhost:${port}`);
});