const express = require('express');
const router = express.Router();
const db = require('../config/db');
const chequearrol = require('../middleware/chequearrol');

router.get('/', chequearrol(['DBA', 'CAJERO']), controller.getAll);
router.post('/', checkRol(['DBA']), controller.create);
router.put('/:id', checkRol(['DBA']), controller.update);
router.delete('/:id', checkRol(['DBA']), controller.delete);
const controller = require('../controladores/facturas.controller');

router.get('/', chequearrol(['DBA', 'CAJERO']), (req, res) => {
  db.query('SELECT * FROM productos', (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

router.post('/', chequearrol(['DBA']), (req, res) => {
  const { Prod_nom, Prod_precio, Prove_id, Depp_id } = req.body;
  db.query(
    'INSERT INTO productos (Prod_nom, Prod_precio, Prove_id, Depp_id) VALUES (?, ?, ?, ?)',
    [Prod_nom, Prod_precio, Prove_id, Depp_id],
    (err, result) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: 'Producto creado', id: result.insertId });
    }
  );
});

router.put('/:id', chequearrol(['DBA']), (req, res) => {
  const { Prod_nom, Prod_precio, Prove_id, Depp_id } = req.body;
  db.query(
    'UPDATE productos SET Prod_nom = ?, Prod_precio = ?, Prove_id = ?, Depp_id = ? WHERE Prod_id = ?',
    [Prod_nom, Prod_precio, Prove_id, Depp_id, req.params.id],
    (err) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: 'Producto actualizado' });
    }
  );
});

router.delete('/:id', chequearrol(['DBA']), (req, res) => {
  db.query('DELETE FROM productos WHERE Prod_id = ?', [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: 'Producto eliminado' });
  });
});

module.exports = router;