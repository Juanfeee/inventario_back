export const requireOwner = (req, res, next) => {
  if (req.user && req.user.rol === 'dueño') {
    next();
  } else {
    return res.status(403).json({
      success: false,
      error: 'Acceso denegado. Se requiere rol de dueño'
    });
  }
};