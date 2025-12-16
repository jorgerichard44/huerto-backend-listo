// backend/scripts/seedProductos.js
const mongoose = require('mongoose');
require('dotenv').config();

// ✅ Conectar a MongoDB Atlas
mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('✅ Conectado a MongoDB Atlas');
    console.log('📊 Base de datos:', mongoose.connection.name);
  })
  .catch(err => console.error('❌ Error de conexión:', err));

// Definir el esquema de Producto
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
  collection: 'productos' // ✅ Nombre exacto de la colección
});

const Producto = mongoose.model('Producto', productoSchema);

// 🌱 Datos de productos (los mismos que ya tienes)
const productos = [
  {
    id: 1,
    nombre: "Plantín de Tomate",
    precio: 2000,
    stock: 10,
    imagen: "/img/plantin-tomate.jpg",
    categoria: "frutas y verduras",
    origen: "Chile",
    descripcion: "Pequeña planta lista para trasplantar en tu huerto.",
    unidad: "unidad",
  },
  {
    id: 2,
    nombre: "Plantín de Acelga",
    precio: 1800,
    stock: 7,
    imagen: "/img/plantin-acelga.jpg",
    categoria: "frutas y verduras",
    origen: "Chile",
    descripcion: "Planta joven de acelga de alta resistencia y rápido crecimiento.",
    unidad: "unidad",
  },
  {
    id: 3,
    nombre: "Zanahoria",
    precio: 2000,
    stock: 10,
    imagen: "/img/zanahoria.jpg",
    categoria: "frutas y verduras",
    origen: "Chile",
    descripcion: "Hortaliza rica en betacarotenos, ideal para fortalecer la vista y el sistema inmunológico.",
    unidad: "kg",
  },
  {
    id: 4,
    nombre: "Manzana",
    precio: 2000,
    stock: 10,
    imagen: "/img/manzana.jpg",
    categoria: "frutas y verduras",
    origen: "Chile",
    descripcion: "Fruta jugosa y crujiente, fuente natural de fibra y antioxidantes.",
    unidad: "kg",
  },
  {
    id: 5,
    nombre: "Naranja",
    precio: 2000,
    stock: 10,
    imagen: "/img/naranja.jpg",
    categoria: "frutas y verduras",
    origen: "Chile",
    descripcion: "Fruta cítrica de sabor dulce y refrescante, reconocida por su alto contenido de vitamina C.",
    unidad: "kg",
  },
  {
    id: 6,
    nombre: "Frutilla",
    precio: 2000,
    stock: 10,
    imagen: "/img/frutilla.jpg",
    categoria: "frutas y verduras",
    origen: "Chile",
    descripcion: "Fruta dulce y aromática, rica en antioxidantes y vitamina C, perfecta para postres o batidos.",
    unidad: "bandeja",
  },
  {
    id: 7,
    nombre: "Semillas de Tomate",
    precio: 1500,
    stock: 20,
    imagen: "/img/semillas-tomate.jpg",
    categoria: "semillas",
    origen: "Chile",
    descripcion: "Semillas de tomate cherry de rápido crecimiento.",
    unidad: "paquete",
  },
  {
    id: 8,
    nombre: "Semillas de Lechuga",
    precio: 1200,
    stock: 15,
    imagen: "/img/semillas-lechuga.jpg",
    categoria: "semillas",
    origen: "Argentina",
    descripcion: "Variedad crespa verde ideal para cultivo urbano.",
    unidad: "paquete",
  },
  {
    id: 9,
    nombre: "Semillas de Zapallo",
    precio: 2000,
    stock: 10,
    imagen: "/img/zapallo.jpg",
    categoria: "semillas",
    origen: "Chile",
    descripcion: "Semillas seleccionadas listas para sembrar o tostar. Ricas en magnesio, zinc y proteínas.",
    unidad: "paquete",
  },
  {
    id: 10,
    nombre: "Fertilizante Orgánico",
    precio: 3500,
    stock: 8,
    imagen: "/img/fertilizante.jpg",
    categoria: "fertilizantes",
    origen: "Chile",
    descripcion: "Fertilizante 100% natural que mejora la calidad del suelo.",
    unidad: "bolsa",
  },
  {
    id: 11,
    nombre: "Compost Natural",
    precio: 2800,
    stock: 12,
    imagen: "/img/compost.jpg",
    categoria: "fertilizantes",
    origen: "Chile",
    descripcion: "Abono ecológico hecho de residuos vegetales compostados.",
    unidad: "bolsa",
  },
  {
    id: 12,
    nombre: "Huevos Orgánicos",
    precio: 2000,
    stock: 10,
    imagen: "/img/huevos-organicos.jpg",
    categoria: "organicos",
    origen: "Chile",
    descripcion: "Producidos por gallinas criadas en libertad y alimentadas con granos naturales.",
    unidad: "docena",
  },
  {
    id: 13,
    nombre: "Miel Natural",
    precio: 2000,
    stock: 10,
    imagen: "/img/miel-natural.jpg",
    categoria: "organicos",
    origen: "Chile",
    descripcion: "Miel pura recolectada de abejas que polinizan flores silvestres.",
    unidad: "frasco",
  },
  {
    id: 14,
    nombre: "Pala de Jardín",
    precio: 4500,
    stock: 10,
    imagen: "/img/pala.jpg",
    categoria: "herramientas",
    origen: "Chile",
    descripcion: "Ideal para cavar, remover y preparar la tierra del huerto.",
    unidad: "unidad",
  },
  {
    id: 15,
    nombre: "Regadera Metálica",
    precio: 6000,
    stock: 5,
    imagen: "/img/regadera.jpg",
    categoria: "herramientas",
    origen: "China",
    descripcion: "Resistente al óxido, perfecta para regar plantas pequeñas.",
    unidad: "unidad",
  },
  {
    id: 16,
    nombre: "Tijeras de Podar",
    precio: 5500,
    stock: 10,
    imagen: "/img/tijera-podar.jpg",
    categoria: "herramientas",
    origen: "Chile",
    descripcion: "Herramienta resistente con filo de acero inoxidable, diseñada para cortes precisos en ramas y tallos.",
    unidad: "unidad",
  },
  {
    id: 17,
    nombre: "Rastrillo",
    precio: 3500,
    stock: 10,
    imagen: "/img/rastrillo.jpg",
    categoria: "herramientas",
    origen: "Chile",
    descripcion: "Rastrillo con mango ergonómico y puntas metálicas. Perfecto para remover hojas o nivelar tierra.",
    unidad: "unidad",
  },
  {
    id: 18,
    nombre: "Guantes de Jardinería",
    precio: 2500,
    stock: 10,
    imagen: "/img/guantes-jardineria.jpg",
    categoria: "herramientas",
    origen: "Chile",
    descripcion: "Guantes cómodos y duraderos que protegen tus manos del sol, espinas y tierra.",
    unidad: "par",
  },
  {
    id: 19,
    nombre: "Manguera",
    precio: 8500,
    stock: 10,
    imagen: "/img/manguera.jpg",
    categoria: "herramientas",
    origen: "Chile",
    descripcion: "Manguera flexible de alta resistencia con boquilla ajustable. Ideal para regar tu huerto o jardín.",
    unidad: "unidad",
  },
];

// 🔄 Función para insertar productos
async function seedProductos() {
  try {
    // Limpiar colección
    await Producto.deleteMany({});
    console.log('🗑️  Colección limpiada');

    // Insertar productos
    await Producto.insertMany(productos);
    console.log(`✅ ${productos.length} productos insertados correctamente`);
    
    // Verificar
    const count = await Producto.countDocuments();
    console.log(`📊 Total de productos en la base de datos: ${count}`);

    mongoose.connection.close();
  } catch (error) {
    console.error('❌ Error al insertar productos:', error);
    mongoose.connection.close();
  }
}

seedProductos();
