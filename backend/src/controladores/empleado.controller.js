const db = require('../config/db');

exports.getAll = (req, res) => {
  db.query('SELECT * FROM empleados', (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
};

exports.create = (req, res) => {
  const { emp_nom, emp_ape, emp_direc, emp_tel } = req.body;
  db.query(
    'INSERT INTO empleados (emp_nom, emp_ape, emp_direc, emp_tel) VALUES (?, ?, ?, ?)',
    [emp_nom, emp_ape, emp_direc, emp_tel],
    (err, result) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: 'Empleado agregado', id: result.insertId });
    }
  );
};

exports.update = (req, res) => {
  const { emp_nom, emp_ape, emp_direc, emp_tel } = req.body;
  db.query(
    'UPDATE empleados SET emp_nom = ?, emp_ape = ?, emp_direc = ?, emp_tel = ? WHERE id = ?',
    [emp_nom, emp_ape, emp_direc, emp_tel, req.params.id],
    (err) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: 'Empleado actualizado' });
    }
  );
};

exports.delete = (req, res) => {
  db.query('DELETE FROM empleados WHERE id = ?', [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: 'Empleado eliminado' });
  });
};
