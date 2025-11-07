// es para probar las claves de la actividad
const authService = require('./auth/AuthService');

// prueba para generar el token
try {
  const payload = { id: 1, username: 'vanessa', role: 'admin' };
  const token = authService.generateToken(payload, {
    issuer: 'tu-sistema',
    audience: 'tus-usuarios',
    expiresIn: '1h'
  });

  console.log('\nToken generado correctamente:\n');
  console.log(token);

  const decoded = authService.verifyToken(token, {
    issuer: 'tu-sistema',
    audience: 'tus-usuarios'
  });

  console.log('\nToken verificado correctamente. Payload decodificado:');
  console.log(decoded);
} catch (err) {
  console.error('\nError en el token:\n', err.message);
}
