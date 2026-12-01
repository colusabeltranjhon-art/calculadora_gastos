/*CREATE DATABASE calculadora_gastos;
USE calculadora_gastos;

CREATE TABLE sueldos (
    id_sueldo INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(50) NOT NULL,
    salario_min BIGINT NOT NULL,
    salario_max BIGINT NOT NULL
);
INSERT INTO sueldos
(nombre, salario_min, salario_max)
VALUES
('Salario minimo', 2000000, 2000000),
('Salario medio', 2000000, 3000000),
('Salario alto', 3000000, 4000000);

CREATE TABLE resumen_anual (
    id_resumen INT AUTO_INCREMENT PRIMARY KEY,
    id_sueldo INT NOT NULL,
    anio INT NOT NULL,
    porcentaje_gastado DECIMAL(5,2) NOT NULL,

    FOREIGN KEY (id_sueldo)
        REFERENCES sueldos(id_sueldo),

    UNIQUE (id_sueldo, anio)
);

INSERT INTO resumen_anual
(id_sueldo, anio, porcentaje_gastado)
VALUES
(1, 1, 95.20),
(2, 2, 79.00),
(3, 3, 90.20);


CREATE TABLE tipos_transaccion (
    id_transaccion INT AUTO_INCREMENT PRIMARY KEY,
    codigo VARCHAR(10) NOT NULL UNIQUE,
    categoria VARCHAR(60) NOT NULL,
    presupuesto_min BIGINT NOT NULL,
    presupuesto_half BIGINT NOT NULL,
    presupuesto_max BIGINT NOT NULL
);

INSERT INTO tipos_transaccion
(codigo, categoria, presupuesto_min, presupuesto_half, presupuesto_max)
VALUES
('TR1', 'Mercado', 450000, 600000),
('TR2', 'Transporte y otros', 200000, 300000),
('TR3', 'Gastos principales', 1530000, 2420000),
('TR4', 'Otros Gastos', 3030000, 5420000);


CREATE TABLE registro_gastos (
    id_gasto INT AUTO_INCREMENT PRIMARY KEY,
    id_sueldo INT NOT NULL,
    id_transaccion INT NOT NULL,

    fecha DATE NOT NULL,
    presupuesto BIGINT NOT NULL,
    gasto_real BIGINT NOT NULL,

    FOREIGN KEY (id_sueldo)
        REFERENCES sueldos(id_sueldo),

    FOREIGN KEY (id_transaccion)
        REFERENCES tipos_transaccion(id_transaccion),

    CHECK (presupuesto >= 0),
    CHECK (gasto_real >= 0)
);


SELECT
    id_gasto,
    presupuesto,
    gasto_real,

    CASE
        WHEN gasto_real >= presupuesto
            THEN 'GASTO'
        ELSE 'AHORRO'
    END AS status

FROM registro_gastos;


SELECT
    YEAR(fecha) AS anio,
    MONTH(fecha) AS mes,

    MAX(salario_mensual) AS salario,

    SUM(gasto_real) AS total_gastado,

    ROUND(
        SUM(gasto_real) /
        MAX(salario_mensual) * 100,
        2
    ) AS porcentaje_gastado,

    MAX(salario_mensual) - SUM(gasto_real)
        AS dinero_restante

FROM registro_gastos

GROUP BY YEAR(fecha), MONTH(fecha);

/*