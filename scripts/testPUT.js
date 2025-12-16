// backend/scripts/testPUT.js
const mongoose = require('mongoose');
require('dotenv').config();

console.log('🧪 TEST DE ACTUALIZACIÓN DE PRODUCTO\n');
console.log('═══════════════════════════════════════════════════\n');

mongoose.connect(process.env.MONGODB_URI)
  .then(async () => {
    console.log('✅ Conectado a MongoDB Atlas');
    console.log('📊 Base de datos:', mongoose.connection.name);
    console.log('');

    // Definir el modelo igual que en el backend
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

    // 1. Buscar el producto ANTES de actualizar
    console.log('🔍 PASO 1: Buscar producto con id: 3\n');
    const productoAntes = await Producto.findOne({ id: 3 });
    
    if (!productoAntes) {
      console.log('❌ Producto no encontrado');
      mongoose.connection.close();
      return;
    }

    console.log('📦 Producto ANTES de actualizar:');
    console.log('   _id:', productoAntes._id);
    console.log('   id:', productoAntes.id);
    console.log('   nombre:', productoAntes.nombre);
    console.log('   precio:', productoAntes.precio);
    console.log('   stock:', productoAntes.stock);
    console.log('');

    // 2. Actualizar el producto
    console.log('🔄 PASO 2: Actualizando producto...\n');
    
    const productoActualizado = await Producto.findOneAndUpdate(
      { id: 3 },
      { 
        nombre: 'Zanahoria del cuidado',
        precio: 2500,  // También cambio el precio para verificar
        stock: 15
      },
      { 
        new: true,
        runValidators: true
      }
    );

    if (!productoActualizado) {
      console.log('❌ Error: No se pudo actualizar');
      mongoose.connection.close();
      return;
    }

    console.log('✅ Producto actualizado exitosamente');
    console.log('');

    // 3. Verificar el producto DESPUÉS de actualizar
    console.log('🔍 PASO 3: Verificar cambios...\n');
    const productoDespues = await Producto.findOne({ id: 3 });

    console.log('📦 Producto DESPUÉS de actualizar:');
    console.log('   _id:', productoDespues._id);
    console.log('   id:', productoDespues.id);
    console.log('   nombre:', productoDespues.nombre);
    console.log('   precio:', productoDespues.precio);
    console.log('   stock:', productoDespues.stock);
    console.log('');

    // 4. Comparar
    console.log('═══════════════════════════════════════════════════\n');
    console.log('📊 COMPARACIÓN:\n');
    console.log('   Nombre ANTES:', productoAntes.nombre);
    console.log('   Nombre DESPUÉS:', productoDespues.nombre);
    console.log('   ¿Cambió?:', productoAntes.nombre !== productoDespues.nombre ? '✅ SÍ' : '❌ NO');
    console.log('');
    console.log('   Precio ANTES:', productoAntes.precio);
    console.log('   Precio DESPUÉS:', productoDespues.precio);
    console.log('   ¿Cambió?:', productoAntes.precio !== productoDespues.precio ? '✅ SÍ' : '❌ NO');
    console.log('');

    // 5. Probar el endpoint del backend
    console.log('═══════════════════════════════════════════════════\n');
    console.log('🌐 PASO 4: Probar endpoint del backend...\n');

    try {
      const response = await fetch('http://localhost:4000/api/productos/3', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          nombre: 'Zanahoria del cuidado FINAL',
          precio: 3000,
          stock: 20
        }),
      });

      const data = await response.json();

      if (response.ok) {
        console.log('✅ Endpoint PUT funcionó correctamente');
        console.log('📦 Respuesta del backend:');
        console.log('   Mensaje:', data.mensaje);
        console.log('   Nombre:', data.producto?.nombre);
        console.log('   Precio:', data.producto?.precio);
        console.log('   Stock:', data.producto?.stock);
      } else {
        console.log('❌ Error en el endpoint:', data.mensaje);
      }
    } catch (error) {
      console.log('❌ Error al llamar al endpoint:', error.message);
      console.log('💡 ¿El backend está corriendo en http://localhost:4000?');
    }

    console.log('');
    console.log('═══════════════════════════════════════════════════\n');
    console.log('✅ Test completado\n');

    mongoose.connection.close();
  })
  .catch(err => {
    console.error('❌ Error de conexión:', err.message);
  });
