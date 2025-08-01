const express = require('express');
const router = express.Router();
const controller = require('../controladores/usuarios.controller');
router.get('/', chequearrol(['DBA', 'CAJERO']), controller.getAll);
router.post('/', checkRol(['DBA']), controller.create);
router.put('/:id', checkRol(['DBA']), controller.update);
router.delete('/:id', checkRol(['DBA']), controller.delete);


// Rutas para usuarios
router.get('/', controller.obtenerUsuarios);
router.post('/', controller.crearUsuario);
router.put('/:id', controller.modificarUsuario);
router.delete('/:id', controller.eliminarUsuario);

module.exports = router;