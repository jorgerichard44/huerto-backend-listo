const express = require('express');
const cors = require('cors');
require('dotenv').config();

// 👇 IMPORTACIÓN CORRECTA
const connectDB = require('./config/database');

const productosRoutes = require('./routes/productos.routes');
const authRoutes = require('./routes/auth.routes');

const app = express();
const PORT = process.env.PORT || 4000;


// Conectar a la base de datos
connectDB();

// Middlewares
app.use(cors());
app.use(express.json());

// Ruta de prueba
app.get('/', (req, res) => {
  res.json({
    mensaje: 'API Huerto funcionando',
    endpoints: {
      productos: '/api/productos',
      registro: '/api/auth/registro'
    }
  });
});

// Rutas
app.use('/api/productos', productosRoutes);
app.use('/api/auth', authRoutes);

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`✅ Servidor Huerto backend corriendo en http://localhost:${PORT}`);
});
