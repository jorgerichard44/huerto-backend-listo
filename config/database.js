// config/database.js
const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    console.log('🔄 Intentando conectar a MongoDB...');
    console.log('📍 URI:', process.env.MONGODB_URI ? 'Definida ✅' : 'NO definida ❌');
    
    await mongoose.connect(process.env.MONGODB_URI);
    
    console.log('✅ Conexión exitosa a MongoDB');
    console.log('📊 Base de datos:', mongoose.connection.name);
    console.log('🌐 Host:', mongoose.connection.host);
    console.log('🔌 Puerto:', mongoose.connection.port || 'N/A');
    console.log('');
  } catch (error) {
    console.error('❌ Error de conexión a MongoDB:', error.message);
    process.exit(1);
  }
};

module.exports = connectDB;

