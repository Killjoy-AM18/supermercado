require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
const port = process.env.PORT || 3000; 

app.use(cors());
app.use(express.json());

// Rutas
app.use('/api/usuarios', require('./rutas/usuarios.rutas'));
app.use('/api/tipousuarios', require('./rutas/tipousuarios.rutas'));
app.use('/api/proveedores', require('./rutas/proveedores.rutas'));
app.use('/api/compras', require('./rutas/compras.rutas')); 
app.use('/api/bodega', require('./rutas/bodega.rutas'));
app.use('/api/facturas', require('./rutas/facturas.rutas'));
app.use('/api/empleados', require('./rutas/empleados.rutas'));
app.use('/api/productos', require('./rutas/productos.rutas'));
app.use('/api/clientes', require('./rutas/clientes.rutas'));

// Middleware para errores
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Error interno del servidor' });
});

// Levantar servidor
app.listen(port, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${port}`);
});