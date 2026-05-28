-- ============================================================
--  MÓDULO: INICIO DE SESIÓN
--  Archivo relacionado: iniciocesion.html + inicio.js
--  localStorage key leída: 'usuarios'
--  localStorage key escrita: 'sesionPaciente' (identificacion)
--  Descripción: Verifica que correo + identificación coincidan
--  con un paciente ya registrado. Si es correcto, inicia sesión.
-- ============================================================

USE curamos_heridas;

-- ------------------------------------------------------------
-- TABLA: sesiones
-- Registra cada inicio de sesión exitoso
-- En localStorage esto equivale a:
--   localStorage.setItem("sesionPaciente", identificacion)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS sesiones (
    id              INT AUTO_INCREMENT PRIMARY KEY,
    id_paciente     INT             NOT NULL,
    identificacion  VARCHAR(20)     NOT NULL,   -- token simple = identificación
    activa          TINYINT(1)      NOT NULL DEFAULT 1,
    ip_cliente      VARCHAR(45)     NULL,        -- opcional para trazabilidad
    iniciada_en     DATETIME        NOT NULL DEFAULT CURRENT_TIMESTAMP,
    cerrada_en      DATETIME        NULL,

    CONSTRAINT fk_sesion_paciente
        FOREIGN KEY (id_paciente) REFERENCES pacientes (id)
        ON DELETE CASCADE
);

CREATE INDEX idx_sesiones_identificacion
    ON sesiones (identificacion);

CREATE INDEX idx_sesiones_activa
    ON sesiones (activa);

-- ------------------------------------------------------------
-- PROCEDIMIENTO: verificar_login
-- Equivale a la función verificar() en inicio.js
-- Recibe correo + identificacion, devuelve los datos del
-- paciente si son válidos (o conjunto vacío si no existe)
-- ------------------------------------------------------------
DELIMITER $$

CREATE PROCEDURE IF NOT EXISTS verificar_login (
    IN  p_correo        VARCHAR(150),
    IN  p_identificacion VARCHAR(20),
    OUT p_resultado     VARCHAR(30)   -- 'OK' o 'NO_ENCONTRADO'
)
BEGIN
    DECLARE v_id_paciente INT DEFAULT 0;

    -- Buscar paciente con correo + identificacion (igual que inicio.js)
    SELECT id INTO v_id_paciente
    FROM pacientes
    WHERE correo        = p_correo
      AND identificacion = p_identificacion
    LIMIT 1;

    IF v_id_paciente > 0 THEN
        -- Registrar la sesión activa
        INSERT INTO sesiones (id_paciente, identificacion)
        VALUES (v_id_paciente, p_identificacion);

        SET p_resultado = 'OK';
    ELSE
        SET p_resultado = 'NO_ENCONTRADO';
    END IF;
END$$

-- ------------------------------------------------------------
-- PROCEDIMIENTO: cerrar_sesion
-- Equivale a:
--   localStorage.removeItem("sesionPaciente")  ← citas.js / cerrarSesion()
-- ------------------------------------------------------------
CREATE PROCEDURE IF NOT EXISTS cerrar_sesion (
    IN p_identificacion VARCHAR(20)
)
BEGIN
    UPDATE sesiones
    SET    activa    = 0,
           cerrada_en = NOW()
    WHERE  identificacion = p_identificacion
      AND  activa         = 1;
END$$

DELIMITER ;

-- ------------------------------------------------------------
-- VISTA: sesiones_activas
-- Muestra qué pacientes tienen sesión abierta en este momento
-- ------------------------------------------------------------
CREATE OR REPLACE VIEW sesiones_activas AS
    SELECT
        s.id            AS id_sesion,
        p.nombre        AS paciente,
        p.correo,
        p.identificacion,
        s.iniciada_en,
        s.ip_cliente
    FROM sesiones s
    JOIN pacientes p ON p.id = s.id_paciente
    WHERE s.activa = 1;

-- ------------------------------------------------------------
-- CONSULTA DE VERIFICACIÓN (equivalente al for-loop de inicio.js)
-- Usar esta query para comprobar credenciales desde backend
-- ------------------------------------------------------------
-- SELECT id, nombre, correo, identificacion, latitud, longitud
-- FROM pacientes
-- WHERE correo        = 'juan@correo.com'
--   AND identificacion = '1000111222'
-- LIMIT 1;