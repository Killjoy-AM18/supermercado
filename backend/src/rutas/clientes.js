const express = require('express');
const router = express.Router();
const db = require('../config/db');
const checkRol = require('../middleware/rolCheck');
const chequearrol = require('../middleware/chequearrol');

router.get('/', chequearrol(['DBA', 'CAJERO']), (req, res) => {
  db.query('SELECT * FROM clientes', (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

router.post('/', chequearrol(['DBA', 'CAJERO']), (req, res) => {
  const { clien_nom, clien_ape, clien_direc, clien_tel } = req.body;
  db.query(
    'INSERT INTO clientes (clien_nom, clien_ape, clien_direc, clien_tel) VALUES (?, ?, ?, ?)',
    [clien_nom, clien_ape, clien_direc, clien_tel],
    (err, result) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: 'Cliente agregado', id: result.insertId });
    }
  );
});

router.put('/:id', chequearrol(['DBA', 'CAJERO']), (req, res) => {
  const { clien_nom, clien_ape, clien_direc, clien_tel } = req.body;
  db.query(
    'UPDATE clientes SET clien_nom = ?, clien_ape = ?, clien_direc = ?, clien_tel = ? WHERE clien_id = ?',
    [clien_nom, clien_ape, clien_direc, clien_tel, req.params.id],
    (err) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: 'Cliente actualizado' });
    }
  );
});

// Eliminar cliente – SOLO DBA
router.delete('/:id', checkRol(['DBA']), (req, res) => {
  db.query('DELETE FROM clientes WHERE clien_id = ?', [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: 'Cliente eliminado' });
  });
});

router.get('/', chequearrol(['DBA', 'CAJERO']), controller.getClientes);
router.post('/', chequearrol(['DBA', 'CAJERO']), controller.crearCliente);
router.put('/:id', chequearrol(['DBA', 'CAJERO']), controller.actualizarCliente);
router.delete('/:id', checkRol(['DBA']), controller.eliminarCliente);
const controller = require('../controladores/clientes.controller');

module.exports = router;