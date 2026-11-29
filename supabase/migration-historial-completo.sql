-- =====================================================================
-- MIGRACIÓN 9 — Historial completo para el paciente
--
-- "Mi historia clínica" muestra cada consulta con TODO lo registrado:
-- signos, diagnósticos, fórmula y exámenes. Para agrupar la fórmula por
-- consulta, la vista de medicamentos del paciente expone id_consulta
-- (columna nueva al final; no cambia nada de lo existente).
--
-- Idempotente. Ejecutar en Supabase → SQL Editor.
-- =====================================================================

CREATE OR REPLACE VIEW vw_paciente_mis_medicamentos
WITH (security_invoker = true) AS
SELECT om.id_orden,
       om.dosis,
       om.frecuencia,
       om.duracion,
       om.indicaciones,
       om.fecha_emision,
       m.id_medicamento,
       m.nombre AS medicamento_nombre,
       m.nombre_generico,
       m.presentacion,
       m.concentracion,
       m.via_administracion,
       cm.id_medico,
       nombre_medico(cm.id_medico) AS medico_nombre,
       me.especialidad AS medico_especialidad,
       om.id_consulta
  FROM orden_medica om
  JOIN consulta_medica cm ON cm.id_consulta = om.id_consulta
  LEFT JOIN medicamento m ON m.id_medicamento = om.id_medicamento
  LEFT JOIN medico me     ON me.id_medico     = cm.id_medico
 WHERE cm.id_paciente = mi_id_paciente()
   AND cm.deleted_at IS NULL
 ORDER BY om.fecha_emision DESC;
