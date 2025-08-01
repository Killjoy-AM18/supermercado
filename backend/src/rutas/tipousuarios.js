const express = require('express');
const router = express.Router();
const controller = require('../controladores/tipousuarios.controller');
router.get('/', chequearrol(['DBA', 'CAJERO']), controller.getAll);
router.post('/', checkRol(['DBA']), controller.create);
router.put('/:id', checkRol(['DBA']), controller.update);
router.delete('/:id', checkRol(['DBA']), controller.delete);
const db = require('../config/db');

// Rutas para tipo de usuarios
router.get('/', controller.obtenerTipos);
router.post('/', controller.crearTipo);
router.put('/:id', controller.modificarTipo);
router.delete('/:id', controller.eliminarTipo);

module.exports = router;