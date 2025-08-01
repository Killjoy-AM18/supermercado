const express = require('express');
const router = express.Router();
const db = require('../config/db');

router.get('/', chequearrol(['DBA', 'CAJERO']), controller.getAll);
router.post('/', checkRol(['DBA']), controller.create);
router.put('/:id', checkRol(['DBA']), controller.update);
router.delete('/:id', checkRol(['DBA']), controller.delete);
const controller = require('../controladores/empleados.controller');

router.get('/', (req, res) => {
  db.query('SELECT * FROM empleados', (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

router.post('/', (req, res) => {
  const { Emp_pnom, Emp_snom, Emp_pape, Emp_sape, Emp_fecn, Emp_feci, Emp_ocupa, Emp_num, Emp_sal, Emp_comi, Emp_direc } = req.body;
  db.query(
    'INSERT INTO empleados (Emp_pnom, Emp_snom, Emp_pape, Emp_sape, Emp_fecn, Emp_feci, Emp_ocupa, Emp_num, Emp_sal, Emp_comi, Emp_direc) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
    [Emp_pnom, Emp_snom, Emp_pape, Emp_sape, Emp_fecn, Emp_feci, Emp_ocupa, Emp_num, Emp_sal, Emp_comi, Emp_direc],
    (err, result) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: 'Empleado agregado', id: result.insertId });
    }
  );
});

router.put('/:id', (req, res) => {
  const { Emp_pnom, Emp_snom, Emp_pape, Emp_sape, Emp_fecn, Emp_feci, Emp_ocupa, Emp_num, Emp_sal, Emp_comi, Emp_direc } = req.body;
  db.query(
    'UPDATE empleados SET Emp_pnom=?, Emp_snom=?, Emp_pape=?, Emp_sape=?, Emp_fecn=?, Emp_feci=?, Emp_ocupa=?, Emp_num=?, Emp_sal=?, Emp_comi=?, Emp_direc=? WHERE Emp_id = ?',
    [Emp_pnom, Emp_snom, Emp_pape, Emp_sape, Emp_fecn, Emp_feci, Emp_ocupa, Emp_num, Emp_sal, Emp_comi, Emp_direc, req.params.id],
    (err) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: 'Empleado actualizado' });
    }
  );
});

router.delete('/:id', (req, res) => {
  db.query('DELETE FROM empleados WHERE Emp_id = ?', [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: 'Empleado eliminado' });
  });
});

module.exports = router;