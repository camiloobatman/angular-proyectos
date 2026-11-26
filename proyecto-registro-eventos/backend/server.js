const express = require('express');
const cors = require('cors');
const pool = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// Ruta de prueba para confirmar que el servidor esta vivo
app.get('/', (req, res) => {
  res.send('Backend de Registro de Eventos funcionando');
});

// Ruta para recibir una inscripcion desde el formulario reactivo
app.post('/inscripciones', async (req, res) => {
  const { nombre, correo, tallerId } = req.body;

  // Validacion basica por si llegan datos incompletos
  if (!nombre || !correo || !tallerId) {
    return res.status(400).json({ mensaje: 'Faltan datos del formulario' });
  }

  try {
    const resultado = await pool.query(
      'INSERT INTO inscripciones (nombre, correo, taller_id) VALUES ($1, $2, $3) RETURNING *',
      [nombre, correo, tallerId]
    );

    res.status(201).json(resultado.rows[0]);
  } catch (error) {
    console.error('Error al guardar la inscripcion:', error);
    res.status(500).json({ mensaje: 'Error al guardar la inscripcion' });
  }
});

// Ruta para listar las inscripciones guardadas, util para verificar
app.get('/inscripciones', async (req, res) => {
  try {
    const resultado = await pool.query('SELECT * FROM inscripciones ORDER BY id DESC');
    res.json(resultado.rows);
  } catch (error) {
    console.error('Error al obtener las inscripciones:', error);
    res.status(500).json({ mensaje: 'Error al obtener las inscripciones' });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});