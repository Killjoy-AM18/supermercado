const express = require('express');
const router = express.Router();
const db = require('../config/db');

router.get('/', (req, res) => {
  db.query('SELECT * FROM bodega', (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

router.post('/', (req, res) => {
  const { Prod_id, Bodega_stock, Ubicacion } = req.body;
  db.query(
    'INSERT INTO bodega (Prod_id, Bodega_stock, Ubicacion) VALUES (?, ?, ?)',
    [Prod_id, Bodega_stock, Ubicacion],
    (err, result) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: 'Producto agregado a bodega', id: result.insertId });
    }
  );
});

router.get('/', controller.getAll);
router.post('/', checkRol(['DBA']), controller.create);
router.put('/:id', checkRol(['DBA']), controller.update);
router.delete('/:id', checkRol(['DBA']), controller.delete);
const controller = require('../controladores/bodega.controller');

module.exports = router;