
const pool = require("./database");

async function probarConexion() {
    try {
        const [rows] = await pool.query(
            "SELECT DATABASE() AS base_datos, NOW() AS fecha_servidor"
        );

        console.log("Conexión exitosa con MySQL");
        console.log("Base de datos:", rows[0].base_datos);
        console.log("Fecha del servidor:", rows[0].fecha_servidor);

    } catch (error) {
        console.error("Error de conexión con MySQL:");
        console.error(error.message);

    } finally {
        await pool.end();
    }
}

probarConexion();
