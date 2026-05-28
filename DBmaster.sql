-- ============================================================
--  SCRIPT MAESTRO - Curamos Heridas
--  Ejecutar este archivo para crear toda la base de datos
--  en el orden correcto (respeta las foreign keys)
--
--  ORDEN DE EJECUCIÓN:
--    1. db_registro.sql  → tabla pacientes
--    2. db_sesion.sql    → tabla sesiones + procedimientos de login
--    3. db_citas.sql     → tablas tipos_consulta + citas
--    4. db_admin.sql     → vistas y consultas administrativas
--
--  COMPATIBILIDAD: MySQL 8+ / MariaDB 10.3+
-- ============================================================

-- Si deseas resetear todo (¡cuidado en producción!):
-- DROP DATABASE IF EXISTS curamos_heridas;

SOURCE db_registro.sql;
SOURCE db_sesion.sql;
SOURCE db_citas.sql;
SOURCE db_admin.sql;

-- Verificar que todo quedó creado:
SELECT 'Base de datos creada exitosamente' AS estado;

SHOW TABLES FROM curamos_heridas;