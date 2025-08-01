const db = require('../config/db');

exports.getAll = (req, res) => {
  db.query('SELECT * FROM productos', (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
};

exports.create = (req, res) => {
  const { prod_nom, precio, stock } = req.body;
  db.query(
    'INSERT INTO productos (prod_nom, precio, stock) VALUES (?, ?, ?)',
    [prod_nom, precio, stock],
    (err, result) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: 'Producto agregado', id: result.insertId });
    }
  );
};

exports.update = (req, res) => {
  const { prod_nom, precio, stock } = req.body;
  db.query(
    'UPDATE productos SET prod_nom = ?, precio = ?, stock = ? WHERE id = ?',
    [prod_nom, precio, stock, req.params.id],
    (err) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: 'Producto actualizado' });
    }
  );
};

exports.delete = (req, res) => {
  db.query('DELETE FROM productos WHERE id = ?', [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: 'Producto eliminado' });
  });
};