
const db = require("../config/database");
// ============================================
// CONSULTA 1: SALARIOS + RESUMEN ANUAL
// ============================================
async function obtenerSueldosConResumen(anio = 2026) {

    const sql = `
        SELECT
            s.id_sueldo,
            s.nombre,
            s.salario_mensual,
            r.anio,
            r.porcentaje_gastado

        FROM sueldos AS s

        INNER JOIN resumen_anual AS r
            ON s.id_sueldo = r.id_sueldo

        WHERE r.anio = ?

        ORDER BY s.id_sueldo;
    `;
    const [resultados] = await db.execute(sql, [anio]);
    return resultados;
}
// ============================================
// CONSULTA 2: TIPOS DE TRANSACCIONES
// ============================================
async function obtenerCategorias() {

    const sql = `
        SELECT
            id_transaccion,
            codigo,
            categoria,
            presupuesto_min,
            presupuesto_max

        FROM tipos_transaccion

        ORDER BY id_transaccion;
    `;
    const [resultados] = await db.execute(sql);
    return resultados;
}
// ============================================
// EXPORTAR FUNCIONES DEL MODEL
// ============================================
module.exports = {
    obtenerSueldosConResumen,
    obtenerCategorias
};
