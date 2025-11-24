import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

// Configuración de la conexión a la base de datos
const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'inventario',
  port: process.env.DB_PORT || 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
};

// Crear pool de conexiones
const pool = mysql.createPool(dbConfig);

// Función para conectar a la base de datos
export const connectDB = async () => {
  try {
    const connection = await pool.getConnection();
    console.log('✅ Conectado a la base de datos MySQL - inventario');
    connection.release();
  } catch (error) {
    console.error('❌ Error conectando a la base de datos:', error.message);
    console.log('🔧 Verifica que:');
    console.log('   1. MySQL esté ejecutándose');
    console.log('   2. La base de datos "inventario" exista');
    console.log('   3. Las credenciales en .env sean correctas');
    process.exit(1);
  }
};

// Función para ejecutar procedimientos almacenados
export const executeQuery = async (procedure, params = []) => {
  let connection;
  try {
    connection = await pool.getConnection();
    
    // Construir la llamada al procedimiento almacenado
    const placeholders = params.map(() => '?').join(',');
    const sql = `CALL ${procedure}(${placeholders})`;
    
    const [results] = await connection.execute(sql, params);
    return results[0] || results;
  } catch (error) {
    console.error('Error en executeQuery:', error);
    throw new Error(`Error en base de datos: ${error.message}`);
  } finally {
    if (connection) connection.release();
  }
};


export default pool;