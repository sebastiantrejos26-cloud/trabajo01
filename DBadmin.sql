-- ============================================================
--  MÓDULO: PANEL ADMINISTRADOR
--  Descripción: Vistas y consultas para que el administrador
--  pueda ver todos los pacientes registrados, sesiones activas
--  y citas agendadas. Este módulo NO modifica datos, solo lee.
-- ============================================================

USE curamos_heridas;

-- ============================================================
-- VISTAS PARA EL ADMIN
-- ============================================================

-- ------------------------------------------------------------
-- VISTA: admin_pacientes
-- Lista completa de pacientes registrados
-- (todos los que pasaron por index2.html + logica.js)
-- ------------------------------------------------------------
CREATE OR REPLACE VIEW admin_pacientes AS
    SELECT
        p.id,
        p.nombre,
        p.identificacion,
        p.correo,
        p.telefono,
        p.latitud,
        p.longitud,
        CASE
            WHEN p.latitud IS NOT NULL
            THEN CONCAT('Lat: ', ROUND(p.latitud, 6), ', Lon: ', ROUND(p.longitud, 6))
            ELSE 'No disponible'
        END                                         AS ubicacion,
        p.precision_gps                             AS precision_gps_metros,
        p.fecha_registro,
        (
            SELECT COUNT(*)
            FROM citas c
            WHERE c.id_paciente = p.id AND c.estado = 'Confirmada'
        )                                           AS citas_activas,
        (
            SELECT COUNT(*)
            FROM citas c
            WHERE c.id_paciente = p.id
        )                                           AS total_citas
    FROM pacientes p
    ORDER BY p.fecha_registro DESC;

-- ------------------------------------------------------------
-- VISTA: admin_citas
-- Lista completa de todas las citas (de todos los pacientes)
-- ------------------------------------------------------------
CREATE OR REPLACE VIEW admin_citas AS
    SELECT
        c.id,
        c.numero_cita,
        c.nombre_paciente                           AS paciente,
        c.identificacion,
        c.telefono,
        c.correo,
        c.tipo_consulta,
        c.fecha_cita,
        c.hora_cita,
        c.ubicacion_texto                           AS ubicacion,
        c.observaciones,
        c.estado,
        c.fecha_agendamiento
    FROM citas c
    ORDER BY c.fecha_cita DESC, c.hora_cita DESC;

-- ------------------------------------------------------------
-- VISTA: admin_citas_hoy
-- Citas confirmadas para el día de hoy
-- ------------------------------------------------------------
CREATE OR REPLACE VIEW admin_citas_hoy AS
    SELECT
        c.numero_cita,
        c.nombre_paciente                           AS paciente,
        c.identificacion,
        c.telefono,
        c.tipo_consulta,
        c.hora_cita,
        c.ubicacion_texto                           AS ubicacion,
        c.observaciones
    FROM citas c
    WHERE c.fecha_cita = CURDATE()
      AND c.estado     = 'Confirmada'
    ORDER BY c.hora_cita;

-- ------------------------------------------------------------
-- VISTA: admin_resumen
-- Estadísticas generales del sistema
-- ------------------------------------------------------------
CREATE OR REPLACE VIEW admin_resumen AS
    SELECT
        (SELECT COUNT(*) FROM pacientes)                                AS total_pacientes,
        (SELECT COUNT(*) FROM citas WHERE estado = 'Confirmada')        AS citas_confirmadas,
        (SELECT COUNT(*) FROM citas WHERE estado = 'Cancelada')         AS citas_canceladas,
        (SELECT COUNT(*) FROM citas WHERE estado = 'Atendida')          AS citas_atendidas,
        (SELECT COUNT(*) FROM citas WHERE fecha_cita = CURDATE()
                                      AND estado = 'Confirmada')        AS citas_hoy,
        (SELECT COUNT(*) FROM sesiones WHERE activa = 1)                AS sesiones_activas;

-- ============================================================
-- CONSULTAS ÚTILES PARA EL ADMIN
-- ============================================================

-- Ver todos los pacientes:
-- SELECT * FROM admin_pacientes;

-- Ver todas las citas:
-- SELECT * FROM admin_citas;

-- Ver citas de hoy:
-- SELECT * FROM admin_citas_hoy;

-- Ver resumen del sistema:
-- SELECT * FROM admin_resumen;

-- Buscar citas de un paciente específico por identificación:
-- SELECT * FROM admin_citas WHERE identificacion = '1000111222';

-- Ver citas por tipo de consulta:
-- SELECT tipo_consulta, COUNT(*) AS total
-- FROM citas WHERE estado = 'Confirmada'
-- GROUP BY tipo_consulta ORDER BY total DESC;

-- Ver citas de la próxima semana:
-- SELECT * FROM admin_citas
-- WHERE fecha_cita BETWEEN CURDATE() AND DATE_ADD(CURDATE(), INTERVAL 7 DAY)
--   AND estado = 'Confirmada'
-- ORDER BY fecha_cita, hora_cita;

-- Marcar una cita como 'Atendida' (después de que el paciente pase):
-- UPDATE citas SET estado = 'Atendida' WHERE id = 1;

-- ============================================================
-- PROCEDIMIENTO: admin_cambiar_estado_cita
-- Permite al admin cambiar el estado de cualquier cita
-- ============================================================
DELIMITER $$

CREATE PROCEDURE IF NOT EXISTS admin_cambiar_estado_cita (
    IN  p_id_cita   INT,
    IN  p_nuevo_estado ENUM('Confirmada', 'Cancelada', 'Atendida'),
    OUT p_resultado VARCHAR(30)
)
BEGIN
    DECLARE v_existe INT DEFAULT 0;

    SELECT COUNT(*) INTO v_existe FROM citas WHERE id = p_id_cita;

    IF v_existe = 0 THEN
        SET p_resultado = 'NO_ENCONTRADA';
    ELSE
        UPDATE citas SET estado = p_nuevo_estado WHERE id = p_id_cita;
        SET p_resultado = 'ACTUALIZADA';
    END IF;
END$$

DELIMITER ;