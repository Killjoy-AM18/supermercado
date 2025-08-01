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
  db.query('SELECT * FROM facturas', (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

router.post('/', chequearrol(['DBA', 'CAJERO']), (req, res) => {
  const { Clien_id, Emp_id, Fecha, Subtotal, Impuesto, Total } = req.body;
  db.query(
    'INSERT INTO facturas (Clien_id, Emp_id, Fecha, Subtotal, Impuesto, Total) VALUES (?, ?, ?, ?, ?, ?)',
    [Clien_id, Emp_id, Fecha, Subtotal, Impuesto, Total],
    (err, result) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: 'Factura registrada', id: result.insertId });
    }
  );
});

router.put('/:id', chequearrol(['DBA']), (req, res) => {
  const { Clien_id, Emp_id, Fecha, Subtotal, Impuesto, Total } = req.body;
  db.query(
    'UPDATE facturas SET Clien_id=?, Emp_id=?, Fecha=?, Subtotal=?, Impuesto=?, Total=? WHERE Factura_id = ?',
    [Clien_id, Emp_id, Fecha, Subtotal, Impuesto, Total, req.params.id],
    (err) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: 'Factura actualizada' });
    }
  );
});

router.delete('/:id', chequearrol(['DBA']), (req, res) => {
  db.query('DELETE FROM facturas WHERE Factura_id = ?', [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: 'Factura eliminada' });
  });
});

module.exports = router;