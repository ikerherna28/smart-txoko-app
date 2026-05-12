const express = require('express');
const path = require('path');
const cors = require('cors');

// Inicializamos la Base de Datos SQLite
const db = require('./config/db');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Rutas de la API REST
const apiRoutes = require('./routes/api');
const adminRoutes = require('./routes/admin');
const iotRoutes = require('./routes/iot');
app.use('/api', apiRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/iot', iotRoutes);

// Servir archivos estáticos del frontend
app.use(express.static(path.join(__dirname, '../frontend')));

// Ruta principal (Login)
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

// Arrancar el servidor
app.listen(PORT, () => {
    console.log(`Servidor de Smart Txoko corriendo en http://localhost:${PORT}`);
});
