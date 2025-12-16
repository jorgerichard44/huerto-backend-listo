// backend/scripts/diagnostic.js
const mongoose = require('mongoose');
require('dotenv').config();

console.log('🔍 DIAGNÓSTICO DEL SISTEMA\n');
console.log('═══════════════════════════════════════════════════\n');

console.log('📁 VARIABLES DE ENTORNO:');
console.log('   MONGODB_URI:', process.env.MONGODB_URI ? '✅ Definida' : '❌ NO definida');
if (process.env.MONGODB_URI) {
  // Ocultar contraseña
  const uriSinPassword = process.env.MONGODB_URI.replace(/:[^@]+@/, ':***@');
  console.log('   URI:', uriSinPassword);
}
console.log('   PORT:', process.env.PORT || '4000');
console.log('');

console.log('🔄 Conectando a MongoDB...\n');

mongoose.connect(process.env.MONGODB_URI)
  .then(async () => {
    console.log('✅ CONEXIÓN EXITOSA\n');
    console.log('═══════════════════════════════════════════════════\n');
    
    console.log('📊 INFORMACIÓN DE LA CONEXIÓN:');
    console.log('   Base de datos:', mongoose.connection.name);
    console.log('   Host:', mongoose.connection.host);
    console.log('   Puerto:', mongoose.connection.port || 'N/A');
    console.log('   Estado:', mongoose.connection.readyState === 1 ? 'Conectado ✅' : 'Desconectado ❌');
    console.log('');

    // Verificar productos
    const productoSchema = new mongoose.Schema({
      id: Number,
      nombre: String,
      precio: Number,
      stock: Number,
      imagen: String,
      categoria: String,
      origen: String,
      descripcion: String,
      unidad: String
    }, {
      collection: 'productos'
    });

    const Producto = mongoose.model('Producto', productoSchema);

    console.log('═══════════════════════════════════════════════════\n');
    console.log('📦 PRODUCTOS EN LA BASE DE DATOS:\n');

    const count = await Producto.countDocuments();
    console.log('   Total de productos:', count);
    console.log('');

    if (count > 0) {
      const zanahoria = await Producto.findOne({ id: 3 });
      if (zanahoria) {
        console.log('🥕 PRODUCTO ZANAHORIA:');
        console.log('   _id:', zanahoria._id);
        console.log('   id:', zanahoria.id);
        console.log('   nombre:', zanahoria.nombre);
        console.log('   precio:', zanahoria.precio);
        console.log('   stock:', zanahoria.stock);
        console.log('');
      } else {
        console.log('❌ Producto con id: 3 no encontrado\n');
      }

      // Mostrar primeros 3 productos
      const productos = await Producto.find().limit(3);
      console.log('📋 PRIMEROS 3 PRODUCTOS:');
      productos.forEach((p, i) => {
        console.log(`   ${i + 1}. ${p.nombre} - $${p.precio}`);
      });
      console.log('');
    } else {
      console.log('⚠️  No hay productos en la base de datos\n');
      console.log('💡 Ejecuta: node scripts/seedProductos.js\n');
    }

    console.log('═══════════════════════════════════════════════════\n');
    console.log('✅ Diagnóstico completado\n');

    mongoose.connection.close();
  })
  .catch(err => {
    console.error('❌ ERROR DE CONEXIÓN:', err.message);
    console.log('');
    console.log('💡 POSIBLES SOLUCIONES:');
    console.log('   1. Verifica que el archivo .env existe');
    console.log('   2. Verifica que MONGODB_URI está definida');
    console.log('   3. Verifica que la contraseña es correcta');
    console.log('   4. Verifica que tienes acceso a internet');
    console.log('');
  });
