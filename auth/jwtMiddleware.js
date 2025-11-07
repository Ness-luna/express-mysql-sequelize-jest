const authService = require('./AuthService');

/**
 * 
 * @param {Object} verifyOptions 
 * @returns {Function}
 */
function authenticateJWT(verifyOptions = {}) {
  return (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'Se necesita el token'});
    }

    const token = authHeader.split(' ')[1];

    try {
      const payload = authService.verifyToken(token, verifyOptions);

      req.user = payload;

      next();
    } catch (err) {
      console.error('Error al verificar el codigo:', err.message);
      return res.status(401).json({ error: 'Token inválido o expirado' });
    }
  };
}

module.exports = { authenticateJWT };
