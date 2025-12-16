// controllers/productos.controller.js

const Producto = require('../models/Producto');

// Obtener resumen del "catálogo"
exports.obtenerResumenHuerto = async (req, res) => {
  try {
    const total = await Producto.countDocuments();
    const productos = await Producto.find().sort({ createdAt: -1 }).limit(10);
    const categorias = await Producto.distinct('categoria');

    res.json({
      totalProductos: total,
      categorias,
      productosRecientes: productos
    });
  } catch (error) {
    console.error('Error al obtener resumen del huerto:', error);
    res.status(500).json({
      mensaje: 'Error al obtener el resumen del huerto',
      error: error.message
    });
  }
};

// Obtener todos los productos
exports.obtenerProductos = async (req, res) => {
  try {
    const productos = await Producto.find().sort({ createdAt: -1 });
    res.json(productos);
  } catch (error) {
    console.error('Error al obtener productos:', error);
    res.status(500).json({
      mensaje: 'Error al obtener productos',
      error: error.message
    });
  }
};

// Obtener un producto por ID
// ✅ CORREGIDO: Busca por campo "id" personalizado
exports.obtenerProductoPorId = async (req, res) => {
  try {
    const { id } = req.params;
    
    // Buscar por el campo "id" personalizado, NO por "_id"
    const producto = await Producto.findOne({ id: parseInt(id) });

    if (!producto) {
      return res.status(404).json({
        mensaje: 'Producto no encontrado'
      });
    }

    res.json(producto);
  } catch (error) {
    console.error('Error al obtener producto:', error);
    res.status(500).json({
      mensaje: 'Error al obtener producto',
      error: error.message
    });
  }
};

// Crear nuevo producto
exports.crearProducto = async (req, res) => {
  try {
    const {
      nombre,
      precio,
      stock,
      imagen,
      categoria,
      origen,
      descripcion,
      unidad
    } = req.body;

    const nuevoProducto = new Producto({
      nombre,
      precio,
      stock,
      imagen,
      categoria,
      origen,
      descripcion,
      unidad
    });

    const guardado = await nuevoProducto.save();
    res.status(201).json(guardado);
  } catch (error) {
    console.error('Error al crear producto:', error);
    res.status(500).json({
      mensaje: 'Error al crear producto',
      error: error.message
    });
  }
};

// Actualizar producto existente
// ✅ CORREGIDO: Busca por campo "id" personalizado
exports.actualizarProducto = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      nombre,
      precio,
      stock,
      imagen,
      categoria,
      origen,
      descripcion,
      unidad
    } = req.body;

    console.log(`🔄 Actualizando producto con id: ${id}`);
    console.log('📦 Datos recibidos:', { nombre, precio, stock });

    // Buscar y actualizar por el campo "id" personalizado, NO por "_id"
    const producto = await Producto.findOneAndUpdate(
      { id: parseInt(id) },  // ← Busca por campo "id"
      {
        nombre,
        precio,
        stock,
        imagen,
        categoria,
        origen,
        descripcion,
        unidad
      },
      {
        new: true,          // devuelve el producto actualizado
        runValidators: true // respeta las validaciones del schema
      }
    );

    if (!producto) {
      return res.status(404).json({
        mensaje: 'Producto no encontrado'
      });
    }

    console.log('✅ Producto actualizado:', producto.nombre);

    res.json({
      mensaje: 'Producto actualizado exitosamente',
      producto: producto
    });
  } catch (error) {
    console.error('❌ Error al actualizar producto:', error);
    res.status(500).json({
      mensaje: 'Error al actualizar producto',
      error: error.message
    });
  }
};

// Eliminar producto
// ✅ CORREGIDO: Busca por campo "id" personalizado
exports.eliminarProducto = async (req, res) => {
  try {
    const { id } = req.params;
    
    // Buscar y eliminar por el campo "id" personalizado, NO por "_id"
    const producto = await Producto.findOneAndDelete({ id: parseInt(id) });

    if (!producto) {
      return res.status(404).json({
        mensaje: 'Producto no encontrado'
      });
    }

    res.json({
      mensaje: 'Producto eliminado correctamente',
      producto
    });
  } catch (error) {
    console.error('Error al eliminar producto:', error);
    res.status(500).json({
      mensaje: 'Error al eliminar producto',
      error: error.message
    });
  }
};
