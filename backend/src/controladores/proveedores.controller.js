const db = require('../config/db');

exports.getAll = (req, res) => {
  db.query('SELECT * FROM proveedores', (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
};

exports.create = (req, res) => {
  const { prov_nom, prov_tel, prov_direc } = req.body;
  db.query(
    'INSERT INTO proveedores (prov_nom, prov_tel, prov_direc) VALUES (?, ?, ?)',
    [prov_nom, prov_tel, prov_direc],
    (err, result) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: 'Proveedor agregado', id: result.insertId });
    }
  );
};

exports.update = (req, res) => {
  const { prov_nom, prov_tel, prov_direc } = req.body;
  db.query(
    'UPDATE proveedores SET prov_nom = ?, prov_tel = ?, prov_direc = ? WHERE id = ?',
    [prov_nom, prov_tel, prov_direc, req.params.id],
    (err) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: 'Proveedor actualizado' });
    }
  );
};

exports.delete = (req, res) => {
  db.query('DELETE FROM proveedores WHERE id = ?', [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: 'Proveedor eliminado' });
  });
};