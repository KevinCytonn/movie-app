import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
import path from 'path'
dotenv.config({ path: './server/.env' });
console.log("db_host",process.env.DB_HOST )

const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'movieapp',
  port: process.env.DB_PORT || 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
};

const pool = mysql.createPool(dbConfig);

export default pool;