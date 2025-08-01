const db = require('../config/db');

exports.getClientes = (req, res) => {
  db.query('SELECT * FROM clientes', (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
};

exports.crearCliente = (req, res) => {
  const { clien_nom, clien_ape, clien_direc, clien_tel } = req.body;
  db.query(
    'INSERT INTO clientes (clien_nom, clien_ape, clien_direc, clien_tel) VALUES (?, ?, ?, ?)',
    [clien_nom, clien_ape, clien_direc, clien_tel],
    (err, result) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: 'Cliente agregado', id: result.insertId });
    }
  );
};

exports.actualizarCliente = (req, res) => {
  const { clien_nom, clien_ape, clien_direc, clien_tel } = req.body;
  const { id } = req.params;
  db.query(
    'UPDATE clientes SET clien_nom = ?, clien_ape = ?, clien_direc = ?, clien_tel = ? WHERE clien_id = ?',
    [clien_nom, clien_ape, clien_direc, clien_tel, id],
    (err) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: 'Cliente actualizado' });
    }
  );
};

exports.eliminarCliente = (req, res) => {
  const { id } = req.params;
  db.query('DELETE FROM clientes WHERE clien_id = ?', [id], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: 'Cliente eliminado' });
  });
};