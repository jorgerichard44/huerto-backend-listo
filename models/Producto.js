const mongoose = require('mongoose');

const productoSchema = new mongoose.Schema(
  {
    nombre: { type: String, required: true },
    precio: { type: Number, required: true },
    stock: { type: Number, required: true, default: 0 },
    imagen: { type: String },
    categoria: { type: String },
    origen: { type: String },
    descripcion: { type: String },
    unidad: { type: String }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('Producto', productoSchema);
