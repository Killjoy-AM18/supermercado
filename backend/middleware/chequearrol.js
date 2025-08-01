exports.permitirSolo = (rolesPermitidos) => {
  return (req, res, next) => {
    const tipo = req.user?.ctipousuario;
    if (!rolesPermitidos.includes(tipo)) {
      return res.status(403).json({ mensaje: 'No tienes permisos para esta acción' });
    }
    next();
  };
};