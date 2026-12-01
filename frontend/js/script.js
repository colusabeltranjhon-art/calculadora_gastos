async function probarConexion() {

    try {
        const respuesta = await fetch('/api/prueba-db');
        const datos = await respuesta.json();
        console.log(datos);

    } catch (error) {
        console.error('Error:', error);
    }

}
probarConexion();
//true: utiliza los arreglos locales datosDemo.
//const MODO_DEMO = true;
const MODO_DEMO = false;
const ANIO_RESUMEN = 2026;

const datosDemo = {

    sueldos: [
        { id_sueldo: 1, nombre: "Salario base 2M", salario_mensual: 2000000, porcentaje_gastado: 95.20 },
        { id_sueldo: 2, nombre: "Salario medio 3M", salario_mensual: 3000000, porcentaje_gastado: 79.00 },
        { id_sueldo: 3, nombre: "Salario alto 4M", salario_mensual: 4000000, porcentaje_gastado: 90.20 },
        { id_sueldo: 4, nombre: "Escenario salarial 2.2M", salario_mensual: 2200000, porcentaje_gastado: 92.00 },
        { id_sueldo: 5, nombre: "Escenario salarial 2.4M", salario_mensual: 2400000, porcentaje_gastado: 89.00 },
        { id_sueldo: 6, nombre: "Escenario salarial 2.6M", salario_mensual: 2600000, porcentaje_gastado: 85.00 },
        { id_sueldo: 7, nombre: "Escenario salarial 2.8M", salario_mensual: 2800000, porcentaje_gastado: 82.00 },
        { id_sueldo: 8, nombre: "Escenario salarial 3.2M", salario_mensual: 3200000, porcentaje_gastado: 81.00 },
        { id_sueldo: 9, nombre: "Escenario salarial 3.5M", salario_mensual: 3500000, porcentaje_gastado: 85.00 },
        { id_sueldo: 10, nombre: "Escenario salarial 3.8M", salario_mensual: 3800000, porcentaje_gastado: 88.00 }
    ],

    categorias: [
        { id_transaccion: 1, codigo: "TR1", categoria: "Mercado", presupuesto_min: 450000, presupuesto_max: 600000 },
        { id_transaccion: 2, codigo: "TR2", categoria: "Transporte y otros", presupuesto_min: 200000, presupuesto_max: 300000 },
        { id_transaccion: 3, codigo: "TR3", categoria: "Gastos principales", presupuesto_min: 1530000, presupuesto_max: 2420000 },
        { id_transaccion: 4, codigo: "TR4", categoria: "Vivienda", presupuesto_min: 700000, presupuesto_max: 1000000 },
        { id_transaccion: 5, codigo: "TR5", categoria: "Servicios publicos", presupuesto_min: 100000, presupuesto_max: 250000 },
        { id_transaccion: 6, codigo: "TR6", categoria: "Salud", presupuesto_min: 80000, presupuesto_max: 300000 },
        { id_transaccion: 7, codigo: "TR7", categoria: "Educacion", presupuesto_min: 50000, presupuesto_max: 250000 },
        { id_transaccion: 8, codigo: "TR8", categoria: "Comunicaciones", presupuesto_min: 50000, presupuesto_max: 150000 },
        { id_transaccion: 9, codigo: "TR9", categoria: "Entretenimiento", presupuesto_min: 50000, presupuesto_max: 200000 },
        { id_transaccion: 10, codigo: "TR10", categoria: "Gastos imprevistos", presupuesto_min: 50000, presupuesto_max: 250000 }
    ]
};
// -------------------------------------------------------
// 3. FORMATO DE MONEDA COLOMBIANA
// -------------------------------------------------------
const formatoCOP = new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0
});

function dinero(valor) {
    return formatoCOP.format(Number(valor) || 0);
}
// -------------------------------------------------------
// 4. REFERENCIAS AL HTML
// -------------------------------------------------------
// Seleccionamos primero el contenedor principal.
// Así evitamos afectar otros elementos de la página.

const calculadora = document.querySelector(".calculadora-gastos");

if (!calculadora) {
    console.error("No se encontró la sección .calculadora-gastos.");
} else {

    const salarySelect = calculadora.querySelector("#salary-select");
    const categoriesList = calculadora.querySelector("#categories-list");
    const resetButton = calculadora.querySelector("#reset-button");

    const salaryValue = calculadora.querySelector("#salary-value");
    const annualPercent = calculadora.querySelector("#annual-percent");
    const annualValue = calculadora.querySelector("#annual-value");

    const totalBudget = calculadora.querySelector("#total-budget");
    const totalSpent = calculadora.querySelector("#total-spent");
    const availableMoney = calculadora.querySelector("#available-money");
    const spentPercent = calculadora.querySelector("#spent-percent");

    const resultTitle = calculadora.querySelector("#result-title");
    const finalMessage = calculadora.querySelector("#final-message");

    // Validamos que existan los elementos principales.
    const elementosPrincipales = [
        salarySelect,
        categoriesList,
        resetButton,
        salaryValue,
        annualPercent,
        annualValue,
        totalBudget,
        totalSpent,
        availableMoney,
        spentPercent,
        resultTitle,
        finalMessage
    ];

    if (elementosPrincipales.some(elemento => !elemento)) {
        console.error("Faltan elementos HTML requeridos por la calculadora.");
    } else {
        // -------------------------------------------------------
        // 5. VARIABLES DE TRABAJO
        // -------------------------------------------------------
        let sueldos = [];
        let categorias = [];
        // -------------------------------------------------------
        // 6. CARGAR DATOS
        // -------------------------------------------------------
        async function cargarDatos() {
            try {

                if (MODO_DEMO) {

                    // Cargamos los datos locales de demostración.
                    sueldos = datosDemo.sueldos;
                    categorias = datosDemo.categorias;

                } else {
                    // En la siguiente fase se consultará la API Node.js.
                    const [respuestaSueldos, respuestaCategorias] =
                        await Promise.all([
                            fetch(`/api/sueldos?anio=${ANIO_RESUMEN}`),
                            fetch("/api/categorias")
                        ]);

                    if (!respuestaSueldos.ok || !respuestaCategorias.ok) {
                        throw new Error(
                            "No fue posible consultar los datos del servidor."
                        );
                    }

                    sueldos = await respuestaSueldos.json();
                    categorias = await respuestaCategorias.json();
                }
                // Una vez cargados los datos, actualizamos la interfaz.
                pintarSueldos();
                pintarCategorias();
                actualizarResumen();

            } catch (error) {
                console.error("Error al cargar la calculadora:", error);

                salarySelect.innerHTML =
                    '<option value="">Error al cargar salarios</option>';

                categoriesList.innerHTML =
                    `<p class="helper">${error.message}</p>`;
            }
        }
        // -------------------------------------------------------
        // 7. MOSTRAR SALARIOS EN EL SELECT
        // -------------------------------------------------------
        function pintarSueldos() {
            salarySelect.innerHTML =
                '<option value="">Selecciona un salario</option>';

            sueldos.forEach((sueldo) => {
                const option = document.createElement("option");

                option.value = sueldo.id_sueldo;

                option.textContent =
                    `${sueldo.nombre} — ${dinero(sueldo.salario_mensual)}`;

                salarySelect.appendChild(option);
            });

            // Seleccionamos el primer salario disponible.
            if (sueldos.length > 0) {
                salarySelect.value = String(sueldos[0].id_sueldo);
            }

            mostrarResumenSalarial();
        }
        // -------------------------------------------------------
        // 8. GENERAR TARJETAS DE CATEGORÍAS
        // -------------------------------------------------------
        function pintarCategorias() {
            categoriesList.innerHTML = "";

            categorias.forEach((categoria) => {
                const card = document.createElement("article");

                card.className = "category-card";
                card.dataset.id = categoria.id_transaccion;

                // Estructura HTML de cada tarjeta.
                card.innerHTML = `
                    <div class="category-top">

                        <div>
                            <span class="category-code"></span>
                            <p class="category-name"></p>
                            <p class="range"></p>
                        </div>

                        <span class="status neutral" data-status>
                            Sin calcular
                        </span>

                    </div>

                    <div class="fields">

                        <div>
                            <label for="budget-${categoria.id_transaccion}">
                                Mi presupuesto (COP)
                            </label>

                            <input
                                id="budget-${categoria.id_transaccion}"
                                data-budget
                                type="number"
                                min="0"
                                step="1000"
                                placeholder="${categoria.presupuesto_min}">
                        </div>

                        <div>
                            <label for="spent-${categoria.id_transaccion}">
                                Gasto real (COP)
                            </label>

                            <input
                                id="spent-${categoria.id_transaccion}"
                                data-spent
                                type="number"
                                min="0"
                                step="1000"
                                placeholder="Ej. 350000">
                        </div>

                    </div>

                    <p class="category-feedback" data-feedback>
                        Ingresa un presupuesto y un gasto para comparar.
                    </p>
                `;

                // Insertamos los datos como texto para evitar
                // interpretar contenido de la base como HTML.
                card.querySelector(".category-code").textContent =
                    categoria.codigo;

                card.querySelector(".category-name").textContent =
                    categoria.categoria;

                card.querySelector(".range").textContent =
                    `Rango de referencia: ${dinero(categoria.presupuesto_min)} – ${dinero(categoria.presupuesto_max)}`;

                const budgetInput = card.querySelector("[data-budget]");
                const spentInput = card.querySelector("[data-spent]");

                // El presupuesto máximo se utiliza como valor inicial.
                budgetInput.value = categoria.presupuesto_max;

                // Cada cambio actualiza los cálculos.
                budgetInput.addEventListener("input", actualizarResumen);
                spentInput.addEventListener("input", actualizarResumen);

                categoriesList.appendChild(card);
            });
        }
        // -------------------------------------------------------
        // 9. OBTENER EL SALARIO SELECCIONADO
        // -------------------------------------------------------
        function obtenerSalarioSeleccionado() {
            return sueldos.find((item) =>
                String(item.id_sueldo) === salarySelect.value
            );
        }
        // -------------------------------------------------------
        // 10. ACTUALIZAR INFORMACIÓN SALARIAL
        // -------------------------------------------------------
        function mostrarResumenSalarial() {
            const sueldo = obtenerSalarioSeleccionado();

            salaryValue.textContent =
                sueldo ? dinero(sueldo.salario_mensual) : dinero(0);

            const porcentaje = sueldo?.porcentaje_gastado;

            annualPercent.textContent =
                porcentaje !== undefined
                    ? `${Number(porcentaje).toFixed(2)}%`
                    : "—";

            const valorAnual = sueldo
                ? sueldo.salario_mensual * 12 *
                  (Number(porcentaje || 0) / 100)
                : 0;

            annualValue.textContent = dinero(valorAnual);
        }
        // -------------------------------------------------------
        // 11. CALCULAR RESUMEN MENSUAL
        // -------------------------------------------------------
        /*    function actualizarResumen() {

            mostrarResumenSalarial();
            let sumaPresupuestos = 0;
            let sumaGastos = 0;
            // Buscamos las tarjetas únicamente dentro
            // de la sección de la calculadora.
            const tarjetas = categoriesList.querySelectorAll(".category-card");

            tarjetas.forEach((card) => {
                const budgetInput = card.querySelector("[data-budget]");
                const spentInput = card.querySelector("[data-spent]");
                const status = card.querySelector("[data-status]");
                const feedback = card.querySelector("[data-feedback]");

                const presupuesto = Number(budgetInput.value);
                const gasto = Number(spentInput.value);

                const presupuestoValido =
                    budgetInput.value !== "" &&
                    Number.isFinite(presupuesto) &&
                    presupuesto > 0;

                const gastoValido =
                    spentInput.value !== "" &&
                    Number.isFinite(gasto) &&
                    gasto >= 0;

                // Reiniciamos el estado visual.
                status.className = "status neutral";
                status.textContent = "Sin calcular";

                feedback.className = "category-feedback";
                // El presupuesto se suma aunque todavía
                // no se haya ingresado el gasto real.
                if (presupuestoValido) {
                    sumaPresupuestos += presupuesto;
                }
                // El gasto se suma cuando tiene un valor válido.
                if (gastoValido) {
                    sumaGastos += gasto;
                }
                // Para determinar AHORRO o GASTO necesitamos
                // que ambos valores sean válidos.
                if (!presupuestoValido || !gastoValido) {

                    if (!presupuestoValido && !gastoValido) {
                        feedback.textContent =
                            "Ingresa un presupuesto mayor que cero y un gasto igual o mayor que cero.";

                    } else if (!presupuestoValido) {
                        feedback.textContent =
                            "Ingresa un presupuesto mayor que cero.";
                    } else {
                        feedback.textContent =
                            "Ingresa el valor del gasto real para comparar.";
                    }
                    return;
                }

                const diferencia = presupuesto - gasto;

                if (gasto >= presupuesto) {

                    status.className = "status gasto";
                    status.textContent = "GASTO";
                    feedback.className = "category-feedback gasto";
                    feedback.textContent =
                        `Superaste el presupuesto por ${dinero(Math.abs(diferencia))}.`;
                } else {
                    status.className = "status ahorro";
                    status.textContent = "AHORRO";
                    feedback.className = "category-feedback ahorro";
                    feedback.textContent =
                        `Quedaste por debajo del presupuesto en ${dinero(diferencia)}.`;
                }
            }); 
            // ---------------------------------------------------
            // 12. CALCULAR DINERO DISPONIBLE Y PORCENTAJE
            // ---------------------------------------------------
            const sueldo = obtenerSalarioSeleccionado();
            const salarioMensual = sueldo?.salario_mensual || 0;
            const disponible = salarioMensual - sumaGastos;
            const porcentajeGastado = salarioMensual > 0
                ? (sumaGastos / salarioMensual) * 100
                : 0;
            // ---------------------------------------------------
            // 13. ACTUALIZAR TARJETAS DEL RESUMEN
            // ---------------------------------------------------
            totalBudget.textContent = dinero(sumaPresupuestos);
            totalSpent.textContent = dinero(sumaGastos);
            availableMoney.textContent = dinero(disponible);
            spentPercent.textContent =
                `${porcentajeGastado.toFixed(1)}%`;
            // ---------------------------------------------------
            // 14. ACTUALIZAR RESULTADO FINAL
            // ---------------------------------------------------
            if (disponible >= 0) {
                resultTitle.textContent =
                    "Resumen de tu presupuesto";

                finalMessage.textContent =
                    `Después de registrar tus gastos, tienes ${dinero(disponible)} disponibles.`;

            } else {
                resultTitle.textContent =
                    "Tus gastos superan tu salario";

                finalMessage.textContent =
                    `Tus gastos superan el salario seleccionado en ${dinero(Math.abs(disponible))}.`;
            }
        } */

                function actualizarResumen() {

                mostrarResumenSalarial();

                let sumaPresupuestos = 0;
                let sumaGastos = 0;

                // Buscamos las tarjetas de categorías.
                const tarjetas = categoriesList.querySelectorAll(".category-card");

                tarjetas.forEach((card) => {

                    const budgetInput = card.querySelector("[data-budget]");
                    const spentInput = card.querySelector("[data-spent]");
                    const status = card.querySelector("[data-status]");
                    const feedback = card.querySelector("[data-feedback]");

                    const presupuesto = Number(budgetInput.value);
                    const gasto = Number(spentInput.value);

                    const presupuestoValido =
                        budgetInput.value !== "" &&
                        Number.isFinite(presupuesto) &&
                        presupuesto > 0;

                    const gastoValido =
                        spentInput.value !== "" &&
                        Number.isFinite(gasto) &&
                        gasto >= 0;

                    // Restablecer estado visual.
                    status.className = "status neutral";
                    status.textContent = "Sin calcular";

                    feedback.className = "category-feedback";

                    // Sumar presupuestos válidos.
                    if (presupuestoValido) {
                        sumaPresupuestos += presupuesto;
                    }

                    // Sumar gastos reales válidos.
                    if (gastoValido) {
                        sumaGastos += gasto;
                    }

                    // Validar datos antes de comparar.
                    if (!presupuestoValido || !gastoValido) {

                        if (!presupuestoValido && !gastoValido) {
                            feedback.textContent =
                                "Ingresa un presupuesto mayor que cero y un gasto igual o mayor que cero.";

                        } else if (!presupuestoValido) {
                            feedback.textContent =
                                "Ingresa un presupuesto mayor que cero.";

                        } else {
                            feedback.textContent =
                                "Ingresa el valor del gasto real para comparar.";
                        }

                        return;
                    }

                    // Comparar presupuesto y gasto.
                    const diferencia = presupuesto - gasto;

                    if (gasto >= presupuesto) {

                        status.className = "status gasto";
                        status.textContent = "GASTO";

                        feedback.className = "category-feedback gasto";
                        feedback.textContent =
                            `Superaste el presupuesto por ${dinero(Math.abs(diferencia))}.`;

                    } else {

                        status.className = "status ahorro";
                        status.textContent = "AHORRO";

                        feedback.className = "category-feedback ahorro";
                        feedback.textContent =
                            `Quedaste por debajo del presupuesto en ${dinero(diferencia)}.`;
                    }
                });

    // Obtener el salario seleccionado.
    const sueldo = obtenerSalarioSeleccionado();

    if (!sueldo || Number(sueldo.salario_mensual) <= 0) {

        totalBudget.textContent = dinero(sumaPresupuestos);
        totalSpent.textContent = dinero(sumaGastos);
        availableMoney.textContent = "—";
        spentPercent.textContent = "—";

        resultTitle.textContent = "Selecciona un salario";
        finalMessage.textContent =
            "Debes seleccionar un salario válido para calcular tu resumen.";

        return;
    }

    // Calcular dinero disponible y porcentaje.
    const salarioMensual = Number(sueldo.salario_mensual);

    const disponible = salarioMensual - sumaGastos;

    const porcentajeGastado =
        (sumaGastos / salarioMensual) * 100;

    // Actualizar tarjetas del resumen.
    totalBudget.textContent = dinero(sumaPresupuestos);
    totalSpent.textContent = dinero(sumaGastos);
    availableMoney.textContent = dinero(disponible);

    spentPercent.textContent =
        `${porcentajeGastado.toFixed(1)}%`;

    // Mostrar resultado final.
    if (disponible >= 0) {

        resultTitle.textContent = "Resumen de tu presupuesto";

        finalMessage.textContent =
            `Después de registrar tus gastos, tienes ${dinero(disponible)} disponibles.`;

    } else {

        resultTitle.textContent = "Tus gastos superan tu salario";

        finalMessage.textContent =
            `Tus gastos superan el salario seleccionado en ${dinero(Math.abs(disponible))}.`;
    }
}





        // -------------------------------------------------------
        // 15. RESTABLECER VALORES
        // -------------------------------------------------------
        function restablecerValores() {

            // Limpiamos todos los gastos reales.
            categoriesList.querySelectorAll("[data-spent]").forEach((input) => {
                input.value = "";
            });

            // Restauramos el presupuesto máximo de cada categoría.
            categoriesList.querySelectorAll("[data-budget]").forEach((input) => {

                const card = input.closest(".category-card");
                const id = Number(card.dataset.id);
                const categoria = categorias.find((item) =>
                    Number(item.id_transaccion) === id
                );

                input.value = categoria
                    ? categoria.presupuesto_max
                    : "";
            });

            // Actualizamos nuevamente todos los resultados.
            actualizarResumen();
        }
        // -------------------------------------------------------
        // 16. EVENTOS
        // -------------------------------------------------------
        salarySelect.addEventListener("change", actualizarResumen);
        resetButton.addEventListener("click", restablecerValores);
        // -------------------------------------------------------
        // 17. INICIAR CALCULADORA
        // -------------------------------------------------------
        cargarDatos();

    }
 }    