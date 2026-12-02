// Importar el controlador de MySQL
const mysql = require('mysql2/promise');
const path = require("path");

// Cargar las variables del archivo .env ubicado en la raíz
require("dotenv").config({
    path: path.resolve(__dirname, "../../.env")
});

// Crear un pool de conexiones
const db = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: Number(process.env.DB_PORT),

    // Habilitar TLS cuando la conexión lo requiera
    ssl: process.env.DB_SSL === 'true'
        ? { minVersion: 'TLSv1.2' }
        : undefined,


    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Exportar la conexión para utilizarla en otros archivos
module.exports = db;