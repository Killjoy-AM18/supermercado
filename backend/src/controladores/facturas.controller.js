const db = require('../config/db');

exports.getAll = (req, res) => {
  db.query('SELECT * FROM facturas', (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
};

exports.create = (req, res) => {
  const { cliente_id, fecha, total } = req.body;
  db.query(
    'INSERT INTO facturas (cliente_id, fecha, total) VALUES (?, ?, ?)',
    [cliente_id, fecha, total],
    (err, result) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: 'Factura creada', id: result.insertId });
    }
  );
};

exports.update = (req, res) => {
  const { cliente_id, fecha, total } = req.body;
  db.query(
    'UPDATE facturas SET cliente_id = ?, fecha = ?, total = ? WHERE id = ?',
    [cliente_id, fecha, total, req.params.id],
    (err) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: 'Factura actualizada' });
    }
  );
};

exports.delete = (req, res) => {
  db.query('DELETE FROM facturas WHERE id = ?', [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: 'Factura eliminada' });
  });
};