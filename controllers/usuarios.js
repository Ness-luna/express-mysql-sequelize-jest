const Usuario = require('../models/Usuario');

// para validar el email
const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(v || '').toLowerCase());

const crearUsuario = async (req, res) => {
    try {
        //validaciones
        const dato = pick(req.body, ['nombre', 'email', 'pass']);

        if (!dato.nombre || !dato.email || !dato.pass) {
            return res.status(400).json({ error: 'nombre, email y pass son obligatorios' });
        }
        if (!isEmail(dato.email)) {
            return res.status(400).json({ error: 'email no tiene un formato válido' });
        }

        const usuario = await Usuario.create(req.body);
        res.status(201).json(usuario);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

const obtenerUsuarios = async (req, res) => {
    const usuarios = await Usuario.findAll();
    res.json(usuarios);
};


const actualizarUsuario = async (req, res) => {
    try {
        const { id } = req.params;
        //validar el id
        if(!Number.isInteger(id) || id <= 0){
            return res.status(400).json({error: 'El id es invalido'})
        }
        //validar el usuario
        const usuario = await Usuario.findByPk(id);
        if(!usuario){
            return res.status(404).json({error: 'El usuario no existe'});
        }
        await Usuario.update(req.body, { where: { id } });
        res.json({ message: 'Usuario actualizado correctamente' });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};


const eliminarUsuario = async (req, res) => {
    try {
        const { id } = req.params;
        //validar el id
        if(!Number.isInteger(id) || id <= 0){
            return res.status(400).json({error: 'El id es invalido'})
        }
        //validar el usuario
        const usuario = await Usuario.findByPk(id);
        if(!usuario){
            return res.status(404).json({error: 'El usuario no existe'});
        }
        await Usuario.destroy({ where: { id } });
        res.json({ message: 'Usuario eliminado correctamente' });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

module.exports = { crearUsuario, obtenerUsuarios, actualizarUsuario, eliminarUsuario };
