// controllers/auth.controller.js

const Usuario = require('../models/Usuario');
const bcrypt = require('bcryptjs');

// Registrar usuario (similar a crearExperiencia)
exports.registrarUsuario = async (req, res) => {
  try {
    const { nombre, correo, password } = req.body;

    if (!nombre || !correo || !password) {
      return res.status(400).json({
        mensaje: 'Todos los campos son obligatorios'
      });
    }

    // ¿Ya existe ese correo?
    const existe = await Usuario.findOne({ correo });
    if (existe) {
      return res.status(400).json({
        mensaje: 'El correo ya está registrado'
      });
    }

    // Encriptar contraseña
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    const nuevoUsuario = new Usuario({
      nombre,
      correo,
      password: passwordHash
    });

    const guardado = await nuevoUsuario.save();

    // Devolver usuario sin password
    const { password: _, ...usuarioSinPassword } = guardado.toObject();

    res.status(201).json(usuarioSinPassword);
  } catch (error) {
    console.error('Error al registrar usuario:', error);
    res.status(500).json({
      mensaje: 'Error al registrar usuario',
      error: error.message
    });
  }
};

// Login usuario (similar a obtenerExperienciaPorId pero validando)
exports.loginUsuario = async (req, res) => {
  try {
    const { correo, password } = req.body;

    if (!correo || !password) {
      return res.status(400).json({
        mensaje: 'Correo y contraseña son obligatorios'
      });
    }

    const usuario = await Usuario.findOne({ correo });
    if (!usuario) {
      return res.status(400).json({
        mensaje: 'Credenciales inválidas'
      });
    }

    const passwordValida = await bcrypt.compare(password, usuario.password);
    if (!passwordValida) {
      return res.status(400).json({
        mensaje: 'Credenciales inválidas'
      });
    }

    const { password: _, ...usuarioSinPassword } = usuario.toObject();

    // Aquí podrías generar un JWT si quisieras
    res.json({
      mensaje: 'Login exitoso',
      usuario: usuarioSinPassword
    });
  } catch (error) {
    console.error('Error en login:', error);
    res.status(500).json({
      mensaje: 'Error al iniciar sesión',
      error: error.message
    });
  }
};

// Obtener todos los usuarios (similar a obtenerExperiencias)
exports.obtenerUsuarios = async (req, res) => {
  try {
    const usuarios = await Usuario.find().sort({ createdAt: -1 });

    const usuariosSinPassword = usuarios.map((u) => {
      const { password, ...resto } = u.toObject();
      return resto;
    });

    res.json(usuariosSinPassword);
  } catch (error) {
    console.error('Error al obtener usuarios:', error);
    res.status(500).json({
      mensaje: 'Error al obtener usuarios',
      error: error.message
    });
  }
};

// Obtener un usuario por ID
exports.obtenerUsuarioPorId = async (req, res) => {
  try {
    const usuario = await Usuario.findById(req.params.id);

    if (!usuario) {
      return res.status(404).json({
        mensaje: 'Usuario no encontrado'
      });
    }

    const { password, ...usuarioSinPassword } = usuario.toObject();
    res.json(usuarioSinPassword);
  } catch (error) {
    console.error('Error al obtener usuario:', error);
    res.status(500).json({
      mensaje: 'Error al obtener usuario',
      error: error.message
    });
  }
};

// Actualizar usuario (sin tocar password aquí)
exports.actualizarUsuario = async (req, res) => {
  try {
    const { nombre, correo } = req.body;

    const usuario = await Usuario.findByIdAndUpdate(
      req.params.id,
      { nombre, correo },
      {
        new: true,
        runValidators: true
      }
    );

    if (!usuario) {
      return res.status(404).json({
        mensaje: 'Usuario no encontrado'
      });
    }

    const { password, ...usuarioSinPassword } = usuario.toObject();
    res.json(usuarioSinPassword);
  } catch (error) {
    console.error('Error al actualizar usuario:', error);
    res.status(500).json({
      mensaje: 'Error al actualizar usuario',
      error: error.message
    });
  }
};

// Eliminar usuario
exports.eliminarUsuario = async (req, res) => {
  try {
    const usuario = await Usuario.findByIdAndDelete(req.params.id);

    if (!usuario) {
      return res.status(404).json({
        mensaje: 'Usuario no encontrado'
      });
    }

    const { password, ...usuarioSinPassword } = usuario.toObject();

    res.json({
      mensaje: 'Usuario eliminado correctamente',
      usuario: usuarioSinPassword
    });
  } catch (error) {
    console.error('Error al eliminar usuario:', error);
    res.status(500).json({
      mensaje: 'Error al eliminar usuario',
      error: error.message
    });
  }
};
