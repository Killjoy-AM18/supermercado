const db = require('../config/db');

exports.getAll = (req, res) => {
  db.query('SELECT * FROM tipousuarios', (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
};

exports.create = (req, res) => {
  const { tipo } = req.body;
  db.query(
    'INSERT INTO tipousuarios (tipo) VALUES (?)',
    [tipo],
    (err, result) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: 'Tipo de usuario agregado', id: result.insertId });
    }
  );
};

exports.update = (req, res) => {
  const { tipo } = req.body;
  db.query(
    'UPDATE tipousuarios SET tipo = ? WHERE id = ?',
    [tipo, req.params.id],
    (err) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: 'Tipo de usuario actualizado' });
    }
  );
};

exports.delete = (req, res) => {
  db.query('DELETE FROM tipousuarios WHERE id = ?', [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: 'Tipo de usuario eliminado' });
  });
};