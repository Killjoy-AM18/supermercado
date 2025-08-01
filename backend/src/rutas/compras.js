const express = require('express');
const router = express.Router();
const db = require('../config/db');

router.get('/', chequearrol(['DBA', 'CAJERO']), controller.getAll);
router.post('/', checkRol(['DBA']), controller.create);
router.put('/:id', checkRol(['DBA']), controller.update);
router.delete('/:id', checkRol(['DBA']), controller.delete);
const controller = require('../controladores/compras.controller');

router.get('/', (req, res) => {
  db.query('SELECT * FROM compras', (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

router.post('/', (req, res) => {
  const { Prove_id, Emp_id, Fecha } = req.body;
  db.query(
    'INSERT INTO compras (Prove_id, Emp_id, Fecha) VALUES (?, ?, ?)',
    [Prove_id, Emp_id, Fecha],
    (err, result) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: 'Compra registrada', id: result.insertId });
    }
  );
});

router.get('/', controller.getAll);
router.post('/', checkRol(['DBA']), controller.create);
router.put('/:id', checkRol(['DBA']), controller.update);
router.delete('/:id', checkRol(['DBA']), controller.delete);
module.exports = router;