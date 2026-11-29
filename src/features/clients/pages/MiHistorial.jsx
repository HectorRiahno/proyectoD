import React, { useState, useEffect } from 'react';
import {
  FileText, Calendar, Stethoscope, ClipboardList,
  FileDown, Paperclip, Loader2, X, Activity, Pill, FlaskConical, Star, BookOpen, Brain,
} from 'lucide-react';
import historialService from '../../../services/historialService';
import { useAsyncResource } from '../../../hooks/useAsyncResource';
import { useMisAdjuntos } from '../../../hooks';
import { generarPdfHistorialCliente, medicamentoService, ordenExamenService } from '../../../services';
import {
  AdjuntoList, AdjuntoViewer,
  PageHeader, KPI, ErrorBanner, EmptyState, LoadingState,
} from '../../../shared/components/ui';

export default function MiHistorial() {
  const { data: consultas, loading, error } = useAsyncResource(
    () => historialService.getMiHistorial(),
    [],
    { initialData: [] },
  );
  const { adjuntos: adjuntosTodos } = useMisAdjuntos();
  const [selected, setSelected] = useState(null);
  const [visor, setVisor]       = useState(null);
  const [downloading, setDownloading] = useState(false);
  const [pdfError, setPdfError]       = useState('');
  // Lo demás que se registró en cada consulta (se agrupa por id_consulta)
  const [extra, setExtra] = useState({ signos: [], diagnosticos: [], recetas: [], examenes: [] });

  useEffect(() => {
    let vivo = true;
    Promise.all([
      historialService.getMisSignos().catch(() => []),
      historialService.getMisDiagnosticos().catch(() => []),
      medicamentoService.getMisMedicamentos().catch(() => []),
      ordenExamenService.getMisOrdenes().catch(() => []),
    ]).then(([signos, diagnosticos, recetas, examenes]) => {
      if (vivo) setExtra({ signos, diagnosticos, recetas, examenes });
    });
    return () => { vivo = false; };
  }, []);

  const adjuntosPorConsulta = adjuntosTodos.reduce((acc, a) => {
    (acc[a.id_consulta] ??= []).push(a);
    return acc;
  }, {});

  const descargarPdfCompleto = async () => {
    setDownloading(true);
    setPdfError('');
    try {
      await generarPdfHistorialCliente();
    } catch (err) {
      setPdfError(err.message ?? 'No se pudo generar el PDF');
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        titulo="Mi historia clínica"
        descripcion="Registro de todas tus consultas médicas"
      >
        <KPI label="Consultas" value={loading ? '···' : consultas.length} color="text-brand-700" />
        <KPI label="Adjuntos"  value={adjuntosTodos.length} color="text-brand-800" />
        <button
          onClick={descargarPdfCompleto}
          disabled={downloading || loading}
          className="ml-2 self-center inline-flex items-center gap-2 px-3.5 py-2 bg-brand-700 hover:bg-brand-800 text-white rounded-xl text-[12.5px] font-medium shadow-[0_4px_14px_-6px_rgba(11,18,32,0.45)] active:scale-[0.99] transition-all duration-150 disabled:opacity-60"
          title="Descarga un PDF con toda tu historia clínica"
        >
          {downloading
            ? <><Loader2 size={13} className="animate-spin" /> Generando…</>
            : <><FileDown size={13} strokeWidth={1.75} /> Descargar PDF</>}
        </button>
      </PageHeader>

      <ErrorBanner msg={error} />
      <ErrorBanner msg={pdfError} onDismiss={() => setPdfError('')} />

      {/* Panel resumen de adjuntos */}
      {!loading && adjuntosTodos.length > 0 && (
        <section className="rounded-2xl border border-line bg-white shadow-[0_1px_2px_rgba(11,18,32,0.04)] p-5">
          <div className="flex items-center gap-2 mb-3">
            <Paperclip size={15} className="text-brand-600" strokeWidth={1.75} />
            <h2 className="text-[14px] font-semibold tracking-tight text-ink-900">Mis documentos adjuntos</h2>
            <span className="text-[11.5px] text-ink-500">
              ({adjuntosTodos.length}) — resultados de laboratorio, radiografías, etc.
            </span>
          </div>
          <AdjuntoList
            adjuntos={adjuntosTodos}
            onPreview={setVisor}
            emptyMessage="Sin documentos adjuntos."
          />
        </section>
      )}

      {loading ? (
        <LoadingState mensaje="Cargando historial…" />
      ) : consultas.length === 0 ? (
        <EmptyState icon={FileText} titulo="Aún no tienes consultas registradas" />
      ) : (
        <div className="space-y-3">
          {consultas.map((c, idx) => {
            const adjuntos = adjuntosPorConsulta[c.id_consulta] ?? [];
            return (
              <button
                key={c.id_consulta}
                onClick={() => setSelected(c)}
                className="group w-full text-left rounded-2xl border border-line bg-white p-5 shadow-[0_1px_2px_rgba(11,18,32,0.04)] hover:border-ink-100 hover:shadow-[0_8px_28px_-14px_rgba(11,18,32,0.18)] transition-all duration-200 relative"
              >
                {idx < consultas.length - 1 && (
                  <div className="absolute left-7 top-16 w-px h-full bg-line" aria-hidden="true" />
                )}
                <div className="flex items-start gap-4">
                  <span className="inline-flex w-11 h-11 items-center justify-center rounded-lg bg-brand-700 text-white shadow-[0_4px_14px_-6px_rgba(26,65,181,0.45)] flex-shrink-0">
                    <ClipboardList size={17} strokeWidth={1.75} />
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-3 mb-1.5">
                      <div className="min-w-0">
                        <p className="text-[14px] font-semibold tracking-tight text-ink-900">
                          {c.medico_nombre ?? 'Consulta médica'}
                        </p>
                        <p className="text-[11.5px] text-ink-500">
                          {c.medico_especialidad ?? 'Consulta general'}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        {adjuntos.length > 0 && (
                          <span
                            className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-md bg-brand-50 text-brand-800 border border-brand-100 font-medium"
                            title={`${adjuntos.length} archivo(s) adjunto(s)`}
                          >
                            <Paperclip size={10} strokeWidth={1.75} /> {adjuntos.length}
                          </span>
                        )}
                        <p className="text-[11.5px] text-ink-500 flex items-center gap-1 tabular-nums">
                          <Calendar size={11} strokeWidth={1.75} />
                          {c.fecha_consulta?.slice(0, 10)}
                        </p>
                      </div>
                    </div>

                    {c.motivo_consulta && (
                      <p className="text-[12.5px] text-ink-700 line-clamp-2 mb-1">
                        <span className="font-medium text-ink-900">Motivo: </span>
                        {c.motivo_consulta}
                      </p>
                    )}
                    {c.impresion_diagnostica && (
                      <p className="text-[12.5px] text-brand-700 line-clamp-1">
                        <span className="font-medium">Diagnóstico: </span>
                        {c.impresion_diagnostica}
                      </p>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {selected && (
        <DetalleConsulta
          consulta={selected}
          extra={extra}
          adjuntos={adjuntosPorConsulta[selected.id_consulta] ?? []}
          onPreviewAdjunto={setVisor}
          onClose={() => setSelected(null)}
        />
      )}

      {visor && <AdjuntoViewer adjunto={visor} onClose={() => setVisor(null)} />}
    </div>
  );
}

function DetalleConsulta({ consulta, extra, adjuntos, onPreviewAdjunto, onClose }) {
  const id = consulta.id_consulta;
  const signos   = extra.signos.filter(x => x.id_consulta === id);
  const dx       = extra.diagnosticos.filter(x => x.id_consulta === id);
  const recetas  = extra.recetas.filter(x => x.id_consulta === id);
  const examenes = extra.examenes.filter(x => x.id_consulta === id);

  const hayTexto = [
    'motivo_consulta', 'enfermedad_actual', 'revision_sistemas', 'examen_fisico',
    'examenes_complementarios', 'analisis_clinico', 'impresion_diagnostica',
    'plan_tratamiento', 'observaciones',
  ].some(k => consulta[k]);
  const vacia = !hayTexto && !signos.length && !dx.length && !recetas.length && !examenes.length;

  return (
    <div className="fixed inset-0 bg-ink-900/40 backdrop-blur-[2px] flex items-center justify-center z-50 p-4 motion-safe:[animation:hp-fade-up_0.2s_ease-out]">
      <div className="relative bg-white rounded-2xl shadow-[0_30px_60px_-20px_rgba(11,18,32,0.35)] border border-line w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col">
        <div className="sticky top-0 bg-white border-b border-line px-6 py-4 flex justify-between items-start gap-4 z-10">
          <span aria-hidden className="absolute left-0 top-3 bottom-3 w-[3px] rounded-r bg-brand-500" />
          <div className="ml-2 min-w-0">
            <h2 className="text-[17px] font-semibold tracking-tight text-ink-900">Consulta médica</h2>
            <p className="text-[12px] text-ink-500 mt-0.5 flex flex-wrap items-center gap-1.5">
              <Stethoscope size={11} strokeWidth={1.75} className="text-brand-600" />
              {consulta.medico_nombre}
              {consulta.medico_especialidad && ` (${consulta.medico_especialidad})`}
              {' · '}{consulta.fecha_consulta?.slice(0, 10)}
            </p>
          </div>
          <button onClick={onClose} className="flex-shrink-0 -mt-0.5 -mr-1 text-ink-500 hover:text-ink-900 hover:bg-surface p-1.5 rounded-lg transition-colors">
            <X size={18} strokeWidth={1.75} />
          </button>
        </div>

        <div className="p-6 space-y-5 overflow-y-auto">
          {(consulta.motivo_consulta || consulta.enfermedad_actual || consulta.revision_sistemas) && (
            <Grupo titulo="Anamnesis" icon={BookOpen}>
              <Seccion titulo="Motivo de consulta"    contenido={consulta.motivo_consulta} />
              <Seccion titulo="Enfermedad actual"     contenido={consulta.enfermedad_actual} />
              <Seccion titulo="Revisión por sistemas" contenido={consulta.revision_sistemas} />
            </Grupo>
          )}

          {signos.length > 0 && (
            <Grupo titulo="Signos vitales" icon={Activity}>
              {signos.map(sv => (
                <div key={sv.id_signos} className="grid grid-cols-3 sm:grid-cols-7 gap-1.5">
                  {sv.presion_sistolica       && <Mini l="Presión" v={`${sv.presion_sistolica}/${sv.presion_diastolica ?? '—'}`} />}
                  {sv.frecuencia_cardiaca     && <Mini l="FC"      v={`${sv.frecuencia_cardiaca} lpm`} />}
                  {sv.frecuencia_respiratoria && <Mini l="FR"      v={`${sv.frecuencia_respiratoria} rpm`} />}
                  {sv.temperatura             && <Mini l="Temp."   v={`${sv.temperatura} °C`} />}
                  {sv.saturacion_oxigeno      && <Mini l="SpO₂"    v={`${sv.saturacion_oxigeno} %`} />}
                  {sv.peso                    && <Mini l="Peso"    v={`${sv.peso} kg`} />}
                  {sv.talla                   && <Mini l="Talla"   v={`${sv.talla} m`} />}
                  {sv.observaciones && <p className="col-span-full text-[12px] text-ink-600">{sv.observaciones}</p>}
                </div>
              ))}
            </Grupo>
          )}

          {(consulta.examen_fisico || consulta.examenes_complementarios) && (
            <Grupo titulo="Examen" icon={Stethoscope}>
              <Seccion titulo="Examen físico"            contenido={consulta.examen_fisico} />
              <Seccion titulo="Exámenes complementarios" contenido={consulta.examenes_complementarios} />
            </Grupo>
          )}

          {dx.length > 0 && (
            <Grupo titulo={`Diagnósticos (${dx.length})`} icon={ClipboardList}>
              <ul className="space-y-1.5">
                {dx.map(d => (
                  <li key={d.id_diagnostico} className="flex flex-wrap items-start gap-2 px-3 py-2 bg-surface border border-line rounded-md">
                    {d.es_principal && (
                      <span className="inline-flex items-center gap-1 text-[10px] bg-amber-50 text-amber-700 border border-amber-100 px-1.5 py-0.5 rounded font-medium">
                        <Star size={9} className="fill-amber-500 text-amber-500" /> Principal
                      </span>
                    )}
                    {d.codigo_cie10 && (
                      <span className="text-[10px] font-mono bg-brand-50 text-brand-700 border border-brand-100 px-1.5 py-0.5 rounded">{d.codigo_cie10}</span>
                    )}
                    <span className="flex-1 min-w-0 text-[12.5px] text-ink-800">{d.descripcion}</span>
                    {d.tipo_diagnostico && <span className="text-[10.5px] text-ink-500">{d.tipo_diagnostico}</span>}
                  </li>
                ))}
              </ul>
            </Grupo>
          )}

          {(consulta.impresion_diagnostica || consulta.analisis_clinico || consulta.plan_tratamiento || consulta.observaciones) && (
            <Grupo titulo="Impresión y plan" icon={Brain}>
              <Seccion titulo="Impresión diagnóstica" contenido={consulta.impresion_diagnostica} highlight />
              <Seccion titulo="Análisis clínico"      contenido={consulta.analisis_clinico} />
              <Seccion titulo="Plan de tratamiento"   contenido={consulta.plan_tratamiento} />
              <Seccion titulo="Observaciones"         contenido={consulta.observaciones} />
            </Grupo>
          )}

          {recetas.length > 0 && (
            <Grupo titulo={`Fórmula médica (${recetas.length})`} icon={Pill}>
              {recetas.map(r => (
                <div key={r.id_orden} className="rounded-lg border border-line bg-surface/60 px-3.5 py-2.5">
                  <p className="text-[13px] font-medium text-ink-900">
                    {r.medicamento_nombre ?? '—'}
                    {r.concentracion && <span className="font-normal text-ink-500"> · {r.concentracion}</span>}
                    {r.presentacion && <span className="font-normal text-ink-500"> · {r.presentacion}</span>}
                  </p>
                  {[r.dosis, r.frecuencia, r.duracion].some(Boolean) && (
                    <p className="text-[12px] text-ink-700 mt-0.5">{[r.dosis, r.frecuencia, r.duracion].filter(Boolean).join(' · ')}</p>
                  )}
                  {r.indicaciones && <p className="text-[11.5px] text-ink-500 italic mt-0.5">{r.indicaciones}</p>}
                </div>
              ))}
            </Grupo>
          )}

          {examenes.length > 0 && (
            <Grupo titulo={`Órdenes de exámenes (${examenes.length})`} icon={FlaskConical}>
              {examenes.map(o => (
                <div key={o.id_orden_examen} className="rounded-lg border border-line bg-surface/60 px-3.5 py-2.5">
                  <p className="text-[12px] font-mono text-brand-800">{o.numero_orden}</p>
                  <ul className="mt-1 space-y-0.5 text-[12.5px] text-ink-800 list-disc pl-5">
                    {(Array.isArray(o.items) ? o.items : []).map((it, i) => <li key={it.id_item ?? i}>{it.nombre}</li>)}
                  </ul>
                  {o.indicaciones && <p className="text-[11.5px] text-ink-500 mt-1">{o.indicaciones}</p>}
                </div>
              ))}
            </Grupo>
          )}

          {vacia && (
            <p className="text-center text-[13px] text-ink-500 py-8">No hay detalles adicionales de esta consulta.</p>
          )}

          <div className="pt-3 border-t border-line">
            <p className="text-[10.5px] font-medium uppercase tracking-[0.12em] text-ink-500 mb-3 flex items-center gap-1.5">
              <Paperclip size={11} strokeWidth={1.75} /> Archivos adjuntos ({adjuntos.length})
            </p>
            <AdjuntoList
              adjuntos={adjuntos}
              onPreview={onPreviewAdjunto}
              emptyMessage="Esta consulta no tiene archivos adjuntos."
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function Grupo({ titulo, icon: Icon, children }) {
  return (
    <section>
      <p className="text-[10.5px] uppercase tracking-[0.12em] font-medium text-brand-700 mb-2 flex items-center gap-1.5">
        <Icon size={11} strokeWidth={2} /> {titulo}
      </p>
      <div className="space-y-2">{children}</div>
    </section>
  );
}

function Mini({ l, v }) {
  return (
    <div className="rounded-md border border-line bg-white px-2 py-1.5 text-center">
      <p className="text-[10px] uppercase tracking-[0.08em] text-ink-500 leading-tight">{l}</p>
      <p className="text-[12px] font-medium text-ink-900 tabular-nums leading-tight mt-0.5">{v}</p>
    </div>
  );
}

function Seccion({ titulo, contenido, highlight = false }) {
  if (!contenido) return null;
  return (
    <div className={`rounded-lg border p-3.5 ${highlight ? 'bg-brand-50/60 border-brand-100' : 'bg-surface/60 border-line'}`}>
      <p className={`text-[10.5px] font-medium uppercase tracking-[0.12em] mb-1.5 ${highlight ? 'text-brand-700' : 'text-ink-500'}`}>
        {titulo}
      </p>
      <p className="text-[13px] text-ink-800 whitespace-pre-wrap">{contenido}</p>
    </div>
  );
}
