
const db = require("./config/database");

const {
    obtenerSueldosConResumen,
    obtenerCategorias
} = require("./models/gastosModel");

async function probarModelo() {
    try {
        console.log("\n--- SUELDOS Y RESUMEN ANUAL ---");

        const sueldos = await obtenerSueldosConResumen(2026);

        console.table(sueldos);

        console.log("\n--- CATEGORIAS ---");

        const categorias = await obtenerCategorias();

        console.table(categorias);
    } catch (error) {

        console.error("Error al consultar el modelo:");
        console.error(error.message);
    } finally {

        await db.end();
    }
}
probarModelo();

console.log("Exportaciones del modelo:", require("./models/gastosModel"));