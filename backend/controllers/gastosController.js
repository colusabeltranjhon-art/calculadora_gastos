
const gastosModel = require("../models/gastosModel");

// Consultar salarios y resumen anual
async function listarSueldos(req, res) {
    try {
        const anio = Number(req.query.anio || 2026);

        if (!Number.isInteger(anio) || anio < 2000 || anio > 2100) {
            return res.status(400).json({
                mensaje: "El año solicitado no es válido."
            });
        }

        const sueldos = await gastosModel.obtenerSueldosConResumen(anio);

        return res.status(200).json(sueldos);

    } catch (error) {
        console.error("Error al consultar salarios:", error.message);

        return res.status(500).json({
            mensaje: "Error interno al consultar los salarios."
        });
    }
}
// Consultar categorías
async function listarCategorias(req, res) {
    try {
        const categorias = await gastosModel.obtenerCategorias();

        return res.status(200).json(categorias);

    } catch (error) {
        console.error("Error al consultar categorías:", error.message);

        return res.status(500).json({
            mensaje: "Error interno al consultar las categorías."
        });
    }
}
// Exportar funciones del controlador
module.exports = {
    listarSueldos,
    listarCategorias
};
