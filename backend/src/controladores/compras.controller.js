const db = require('../config/db');

exports.getAll = (req, res) => {
  db.query('SELECT * FROM compras', (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
};

exports.create = (req, res) => {
  const { prod_id, prov_id, cantidad, fecha } = req.body;
  db.query('INSERT INTO compras (prod_id, prov_id, cantidad, fecha) VALUES (?, ?, ?, ?)',
    [prod_id, prov_id, cantidad, fecha], (err, result) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: 'Compra registrada', id: result.insertId });
    });
};

exports.update = (req, res) => {
  const { prod_id, prov_id, cantidad, fecha } = req.body;
  db.query('UPDATE compras SET prod_id = ?, prov_id = ?, cantidad = ?, fecha = ? WHERE id = ?',
    [prod_id, prov_id, cantidad, fecha, req.params.id], (err) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: 'Compra actualizada' });
    });
};

exports.delete = (req, res) => {
  db.query('DELETE FROM compras WHERE id = ?', [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: 'Compra eliminada' });
  });
};