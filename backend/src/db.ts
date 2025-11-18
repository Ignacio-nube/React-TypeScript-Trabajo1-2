import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

export const conexion = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: Number(process.env.DB_PORT),
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Verificar conexión
export const verificarConexion = async () => {
  try {
    const conn = await conexion.getConnection();
    console.log('✓ Conexión a MySQL establecida');
    conn.release();
  } catch (error) {
    console.error('✗ Error al conectar a MySQL:', error);
  }
};
