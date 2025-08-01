const db = require('../config/db');

exports.getAll = (req, res) => {
  db.query('SELECT * FROM bodega', (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
};

exports.create = (req, res) => {
  const { Prod_id, Bodega_stock, Ubicacion } = req.body;
  db.query(
    'INSERT INTO bodega (Prod_id, Bodega_stock, Ubicacion) VALUES (?, ?, ?)',
    [Prod_id, Bodega_stock, Ubicacion],
    (err, result) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: 'Registro agregado', id: result.insertId });
    }
  );
};

exports.update = (req, res) => {
  const { Prod_id, Bodega_stock, Ubicacion } = req.body;
  db.query(
    'UPDATE bodega SET Prod_id = ?, Bodega_stock = ?, Ubicacion = ? WHERE id = ?',
    [Prod_id, Bodega_stock, Ubicacion, req.params.id],
    (err) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: 'Registro actualizado' });
    }
  );
};

exports.delete = (req, res) => {
  db.query('DELETE FROM bodega WHERE id = ?', [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: 'Registro eliminado' });
  });
};