const { Router } = require('express');
const { 
    crearUsuario, 
    obtenerUsuarios, 
    actualizarUsuario, 
    eliminarUsuario } = require('../controllers/usuarios');

const router = Router();

/**
 * @swagger
 * /api/usuarios
 *  get:
 *   summary: cargar usuarios
 *   tags: [Usuario]
 *   responses:
 */
router.get('/', obtenerUsuarios);

/**
 * @swagger
 * /api/usuarios
 *  post:
 *   summary: crear un nuevo usuario
 *   tags: [Usuario]
 *   responses:
 */
router.post('/', crearUsuario);

/**
 * @Swagger
 * /api/usuarios/{id}:
 *  put:
 *   summary: actualizar un usuario ya creado
 *   tags: [Usuario]
 *   parameters:
 *    -
 */
router.put('/:id', actualizarUsuario);

/**
 * @swagger
 * /api/usuarios/{id}:
 *   delete:
 *    summary: eliminar un usuario
 *    tags: [Usuario]
 */
router.delete('/:id', eliminarUsuario);

module.exports = router;

