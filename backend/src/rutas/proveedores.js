const express = require('express');
const router = express.Router();
const db = require('../config/db');
router.get('/', chequearrol(['DBA', 'CAJERO']), controller.getAll);
router.post('/', checkRol(['DBA']), controller.create);
router.put('/:id', checkRol(['DBA']), controller.update);
router.delete('/:id', checkRol(['DBA']), controller.delete);
const controller = require('../controladores/proveedores.controller');

router.get('/', (req, res) => {
  db.query('SELECT * FROM proveedores', (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

router.post('/', (req, res) => {
  const { Prove_nom, Prove_num, Prove_direc } = req.body;
  db.query(
    'INSERT INTO proveedores (Prove_nom, Prove_num, Prove_direc) VALUES (?, ?, ?)',
    [Prove_nom, Prove_num, Prove_direc],
    (err, result) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: 'Proveedor agregado', id: result.insertId });
    }
  );
});

module.exports = router;