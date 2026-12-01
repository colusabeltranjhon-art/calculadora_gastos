
const express = require("express");
const path = require("path");

const db = require("./config/database");
const gastosRoutes = require("./routers/gastosRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Mostrar el frontend
app.use(express.static(path.join(__dirname, "../frontend")));

// Registrar las rutas de gastos
app.use("/api", gastosRoutes);

// Probar conexión con MySQL
app.get("/api/prueba-db", async (req, res) => {
    try {
        const [resultado] = await db.query(
            "SELECT DATABASE() AS base_datos, NOW() AS fecha"
        );

        res.status(200).json({
            mensaje: "Conexión exitosa con MySQL",
            baseDatos: resultado[0].base_datos,
            fecha: resultado[0].fecha
        });

    } catch (error) {
        console.error("Error de conexión:", error.message);

        res.status(500).json({
            mensaje: "Error de conexión con MySQL"
        });
    }
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor activo en http://localhost:${PORT}`);
});

 // const cors = require("cors");
 // app.use(cors());