-- ============================================================
--  MÓDULO: REGISTRO DE PACIENTES
--  Archivo relacionado: index2.html + logica.js
--  localStorage key: 'usuarios'
--  Descripción: Almacena los datos del paciente cuando
--  presiona "Guardar y Obtener Ubicación"
-- ============================================================

-- Crear base de datos (si no existe)
CREATE DATABASE IF NOT EXISTS curamos_heridas
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE curamos_heridas;

-- ------------------------------------------------------------
-- TABLA: pacientes
-- Espejo exacto del objeto 'usuario' guardado en localStorage
-- {
--   nombre, telefono, correo, identificacion,
--   ubicacion: { latitud, longitud, precision },
--   fecha
-- }
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS pacientes (
    id              INT AUTO_INCREMENT PRIMARY KEY,

    -- Datos personales del formulario (index2.html)
    nombre          VARCHAR(150)        NOT NULL,
    telefono        VARCHAR(15)         NOT NULL,
    correo          VARCHAR(150)        NOT NULL UNIQUE,
    identificacion  VARCHAR(20)         NOT NULL UNIQUE,

    -- Datos de geolocalización (navigator.geolocation → logica.js)
    latitud         DECIMAL(10, 7)      NULL,
    longitud        DECIMAL(10, 7)      NULL,
    precision_gps   DECIMAL(10, 2)      NULL,   -- valor de position.coords.accuracy

    -- Fecha y hora en que se registró (new Date().toLocaleString())
    fecha_registro  DATETIME            NOT NULL DEFAULT CURRENT_TIMESTAMP,

    -- Auditoría
    creado_en       TIMESTAMP           NOT NULL DEFAULT CURRENT_TIMESTAMP,
    actualizado_en  TIMESTAMP           NOT NULL DEFAULT CURRENT_TIMESTAMP
                                            ON UPDATE CURRENT_TIMESTAMP
);

-- ------------------------------------------------------------
-- ÍNDICES útiles para búsqueda rápida por correo e identificación
-- (los mismos campos que usa inicio.js para verificar sesión)
-- ------------------------------------------------------------
CREATE INDEX idx_pacientes_correo
    ON pacientes (correo);

CREATE INDEX idx_pacientes_identificacion
    ON pacientes (identificacion);

-- ------------------------------------------------------------
-- PROCEDIMIENTO: registrar_paciente
-- Equivale a la función guardar() en logica.js
-- Inserta o actualiza si la identificación ya existe
-- ------------------------------------------------------------
DELIMITER $$

CREATE PROCEDURE IF NOT EXISTS registrar_paciente (
    IN p_nombre         VARCHAR(150),
    IN p_telefono       VARCHAR(15),
    IN p_correo         VARCHAR(150),
    IN p_identificacion VARCHAR(20),
    IN p_latitud        DECIMAL(10, 7),
    IN p_longitud       DECIMAL(10, 7),
    IN p_precision      DECIMAL(10, 2)
)
BEGIN
    -- Si ya existe el correo o la identificación → actualiza
    INSERT INTO pacientes
        (nombre, telefono, correo, identificacion, latitud, longitud, precision_gps)
    VALUES
        (p_nombre, p_telefono, p_correo, p_identificacion, p_latitud, p_longitud, p_precision)
    ON DUPLICATE KEY UPDATE
        nombre        = VALUES(nombre),
        telefono      = VALUES(telefono),
        latitud       = VALUES(latitud),
        longitud      = VALUES(longitud),
        precision_gps = VALUES(precision_gps);
END$$

DELIMITER ;

-- ------------------------------------------------------------
-- DATOS DE PRUEBA (equivalente a probar el formulario)
-- ------------------------------------------------------------
INSERT INTO pacientes
    (nombre, telefono, correo, identificacion, latitud, longitud, precision_gps)
VALUES
    ('Juan Pérez',   '3001234567', 'juan@correo.com',  '1000111222', 2.441892, -76.606380, 15.00),
    ('María García', '3109876543', 'maria@correo.com', '1000333444', 2.443100, -76.607000, 20.00);