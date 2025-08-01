const express = require('express');
const router = express.Router();
const controller = require('../controladores/usuarios.controller');

router.get('/', controller.obtenerUsuarios);
router.post('/', controller.crearUsuario);
// Puedes agregar PUT, DELETE, etc.

module.exports = router;
const db = require('../db');

exports.obtenerUsuarios = (req, res) => {
  db.query('SELECT * FROM usuarios', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
};

exports.crearUsuario = (req, res) => {
  const { usuario, clave, emp_id, ctipousuario, estado } = req.body;
  db.query('INSERT INTO usuarios (usuario, clave, emp_id, ctipousuario, fecha, estado, logged_in) VALUES (?, ?, ?, ?, CURDATE(), ?, 0)',
    [usuario, clave, emp_id, ctipousuario, estado],
    (err, results) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: 'Usuario creado', id: results.insertId });
    });
};