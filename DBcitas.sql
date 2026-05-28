-- ============================================================
--  MÓDULO: AGENDAMIENTO DE CITAS
--  Archivo relacionado: index3.html + citas.js
--  localStorage key leída:  'sesionPaciente', 'usuarios'
--  localStorage key escrita: 'citas_{identificacion}'
--  Descripción: Almacena las citas agendadas por cada paciente.
--  Los datos del paciente se cargan automáticamente desde
--  la sesión activa (igual que cargarPaciente() en citas.js)
-- ============================================================

USE curamos_heridas;

-- ------------------------------------------------------------
-- TABLA: tipos_consulta
-- Equivale al <select id="tipo"> en index3.html
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS tipos_consulta (
    id          INT AUTO_INCREMENT PRIMARY KEY,
    nombre      VARCHAR(100) NOT NULL UNIQUE
);

INSERT INTO tipos_consulta (nombre) VALUES
    ('Heridas Crónicas'),
    ('Quemaduras'),
    ('Úlceras por Presión'),
    ('Pie Diabético'),
    ('Curación General'),
    ('Seguimiento');

-- ------------------------------------------------------------
-- TABLA: citas
-- Espejo exacto del objeto 'cita' en citas.js:
-- {
--   numero, paciente, identificacion, idUsuario,
--   telefono, correo, tipoConsulta,
--   fecha, hora, ubicacion, coordenadas,
--   observaciones, estado, fechaAgendamiento
-- }
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS citas (
    id                  INT AUTO_INCREMENT PRIMARY KEY,

    -- Número correlativo por paciente (numCita en citas.js)
    numero_cita         INT             NOT NULL,

    -- Relación con el paciente (idUsuario = identificacion)
    id_paciente         INT             NOT NULL,
    identificacion      VARCHAR(20)     NOT NULL,

    -- Datos copiados del paciente al momento de agendar
    -- (así funciona citas.js: copia los datos en el objeto cita)
    nombre_paciente     VARCHAR(150)    NOT NULL,
    telefono            VARCHAR(15)     NOT NULL,
    correo              VARCHAR(150)    NOT NULL,

    -- Tipo de consulta (viene del select en index3.html)
    id_tipo_consulta    INT             NULL,
    tipo_consulta       VARCHAR(100)    NOT NULL,

    -- Fecha y hora de la cita
    fecha_cita          DATE            NOT NULL,
    hora_cita           TIME            NOT NULL,

    -- Ubicación en texto (ej: "Lat: 2.441892, Lon: -76.606380")
    ubicacion_texto     VARCHAR(100)    NULL DEFAULT 'No disponible',

    -- Coordenadas separadas (de paciente.ubicacion)
    latitud             DECIMAL(10, 7)  NULL,
    longitud            DECIMAL(10, 7)  NULL,

    -- Observaciones del formulario
    observaciones       TEXT            NULL,

    -- Estado: 'Confirmada', 'Cancelada'
    estado              ENUM('Confirmada', 'Cancelada', 'Atendida')
                                        NOT NULL DEFAULT 'Confirmada',

    -- Fecha en que se agendó (new Date().toLocaleString())
    fecha_agendamiento  DATETIME        NOT NULL DEFAULT CURRENT_TIMESTAMP,

    -- Auditoría
    actualizado_en      TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP
                                            ON UPDATE CURRENT_TIMESTAMP,

    -- Restricción: no puede haber dos citas para la misma fecha/hora
    -- (equivale a existeCita(fecha, hora) en citas.js)
    CONSTRAINT uq_fecha_hora UNIQUE (fecha_cita, hora_cita, estado),

    CONSTRAINT fk_cita_paciente
        FOREIGN KEY (id_paciente) REFERENCES pacientes (id)
        ON DELETE CASCADE,

    CONSTRAINT fk_cita_tipo
        FOREIGN KEY (id_tipo_consulta) REFERENCES tipos_consulta (id)
        ON DELETE SET NULL
);

-- Índices para búsquedas frecuentes
CREATE INDEX idx_citas_paciente     ON citas (id_paciente);
CREATE INDEX idx_citas_identificacion ON citas (identificacion);
CREATE INDEX idx_citas_fecha        ON citas (fecha_cita);
CREATE INDEX idx_citas_estado       ON citas (estado);

-- ------------------------------------------------------------
-- PROCEDIMIENTO: agendar_cita
-- Equivale a la función agendarCita() en citas.js
-- Valida que no exista otra cita en la misma fecha/hora
-- ------------------------------------------------------------
DELIMITER $$

CREATE PROCEDURE IF NOT EXISTS agendar_cita (
    IN  p_identificacion    VARCHAR(20),
    IN  p_tipo_consulta     VARCHAR(100),
    IN  p_fecha             DATE,
    IN  p_hora              TIME,
    IN  p_observaciones     TEXT,
    OUT p_resultado         VARCHAR(50)
)
BEGIN
    DECLARE v_id_paciente   INT     DEFAULT 0;
    DECLARE v_nombre        VARCHAR(150);
    DECLARE v_telefono      VARCHAR(15);
    DECLARE v_correo        VARCHAR(150);
    DECLARE v_latitud       DECIMAL(10,7);
    DECLARE v_longitud      DECIMAL(10,7);
    DECLARE v_id_tipo       INT     DEFAULT NULL;
    DECLARE v_num_cita      INT     DEFAULT 1;
    DECLARE v_existe        INT     DEFAULT 0;
    DECLARE v_dia_semana    INT;

    -- ① Verificar que el paciente existe (sesión activa)
    SELECT id, nombre, telefono, correo, latitud, longitud
    INTO   v_id_paciente, v_nombre, v_telefono, v_correo, v_latitud, v_longitud
    FROM   pacientes
    WHERE  identificacion = p_identificacion
    LIMIT  1;

    IF v_id_paciente = 0 THEN
        SET p_resultado = 'PACIENTE_NO_ENCONTRADO';
        LEAVE proc;
    END IF;

    -- ② Validar que no sea domingo (DAYOFWEEK: 1=domingo)
    SET v_dia_semana = DAYOFWEEK(p_fecha);
    IF v_dia_semana = 1 THEN
        SET p_resultado = 'DIA_NO_PERMITIDO';
        LEAVE proc;
    END IF;

    -- ③ Validar horario 15:00 – 21:59 (igual que validarHora en citas.js)
    IF HOUR(p_hora) < 15 OR HOUR(p_hora) >= 22 THEN
        SET p_resultado = 'HORA_FUERA_DE_RANGO';
        LEAVE proc;
    END IF;

    -- ④ Verificar que no exista otra cita en esa fecha/hora
    SELECT COUNT(*) INTO v_existe
    FROM   citas
    WHERE  fecha_cita = p_fecha
      AND  hora_cita  = p_hora
      AND  estado     = 'Confirmada';

    IF v_existe > 0 THEN
        SET p_resultado = 'HORARIO_OCUPADO';
        LEAVE proc;
    END IF;

    -- ⑤ Obtener tipo de consulta
    SELECT id INTO v_id_tipo FROM tipos_consulta WHERE nombre = p_tipo_consulta LIMIT 1;

    -- ⑥ Obtener el siguiente número de cita para este paciente
    SELECT IFNULL(MAX(numero_cita), 0) + 1
    INTO   v_num_cita
    FROM   citas
    WHERE  id_paciente = v_id_paciente;

    -- ⑦ Insertar la cita
    INSERT INTO citas (
        numero_cita, id_paciente, identificacion,
        nombre_paciente, telefono, correo,
        id_tipo_consulta, tipo_consulta,
        fecha_cita, hora_cita,
        ubicacion_texto, latitud, longitud,
        observaciones, estado
    ) VALUES (
        v_num_cita, v_id_paciente, p_identificacion,
        v_nombre, v_telefono, v_correo,
        v_id_tipo, p_tipo_consulta,
        p_fecha, p_hora,
        CASE
            WHEN v_latitud IS NOT NULL
            THEN CONCAT('Lat: ', ROUND(v_latitud,6), ', Lon: ', ROUND(v_longitud,6))
            ELSE 'No disponible'
        END,
        v_latitud, v_longitud,
        p_observaciones, 'Confirmada'
    );

    SET p_resultado = 'CITA_AGENDADA';

END$$

-- ------------------------------------------------------------
-- PROCEDIMIENTO: cancelar_cita
-- Equivale a cancelarCita(index) en citas.js
-- En lugar de borrar el registro, cambia el estado a 'Cancelada'
-- ------------------------------------------------------------
CREATE PROCEDURE IF NOT EXISTS cancelar_cita (
    IN  p_id_cita       INT,
    IN  p_identificacion VARCHAR(20),
    OUT p_resultado     VARCHAR(30)
)
BEGIN
    DECLARE v_existe INT DEFAULT 0;

    SELECT COUNT(*) INTO v_existe
    FROM   citas
    WHERE  id            = p_id_cita
      AND  identificacion = p_identificacion
      AND  estado         = 'Confirmada';

    IF v_existe = 0 THEN
        SET p_resultado = 'NO_ENCONTRADA';
    ELSE
        UPDATE citas
        SET    estado = 'Cancelada'
        WHERE  id     = p_id_cita;
        SET p_resultado = 'CANCELADA';
    END IF;
END$$

DELIMITER ;

-- ------------------------------------------------------------
-- CONSULTAS EQUIVALENTES AL localStorage
-- ------------------------------------------------------------

-- Cargar citas de un paciente (equivale a cargarCitas() en citas.js)
-- localStorage key: 'citas_{identificacion}'
-- SELECT * FROM citas WHERE identificacion = '1000111222' AND estado = 'Confirmada'
-- ORDER BY fecha_cita, hora_cita;

-- Verificar si ya existe cita en fecha/hora (existeCita en citas.js)
-- SELECT COUNT(*) FROM citas
-- WHERE fecha_cita = '2025-07-10' AND hora_cita = '15:30:00' AND estado = 'Confirmada';

-- ------------------------------------------------------------
-- DATOS DE PRUEBA
-- ------------------------------------------------------------
INSERT INTO citas (
    numero_cita, id_paciente, identificacion,
    nombre_paciente, telefono, correo,
    tipo_consulta, fecha_cita, hora_cita,
    ubicacion_texto, latitud, longitud,
    observaciones, estado
) VALUES (
    1, 1, '1000111222',
    'Juan Pérez', '3001234567', 'juan@correo.com',
    'Curación General', '2025-07-10', '15:30:00',
    'Lat: 2.441892, Lon: -76.606380', 2.441892, -76.606380,
    'Primera consulta', 'Confirmada'
);