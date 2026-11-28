import React from 'react';
import { FilterDate } from './FilterControls';
import { TabPills } from './Toolbar';

const PRESETS = [
  { value: 7, label: '7 días' },
  { value: 30, label: '30 días' },
  { value: 90, label: '90 días' },
  { value: 365, label: '1 año' },
];

const isoToday = () => new Date().toISOString().slice(0, 10);
const isoMinusDays = (n) => {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString().slice(0, 10);
};

/**
 * Selector de rango de fechas con presets rápidos.
 *
 *   <FiltroFechas
 *     desde={desde} hasta={hasta}
 *     onChange={(d, h) => { setDesde(d); setHasta(h); }}
 *   />
 *
 * El admin puede:
 *   - Pulsar un preset (7/30/90 días, 1 año)
 *   - Editar manualmente desde/hasta con inputs date
 */
export function FiltroFechas({ desde, hasta, onChange }) {
  const hoy = isoToday();
  const preset = hasta === hoy
    ? PRESETS.find(({ value }) => desde === isoMinusDays(value - 1))?.value
    : undefined;

  return (
    <div className="flex flex-wrap items-end gap-3">
      <div className="flex flex-wrap gap-2">
        <FilterDate label="Desde" value={desde} max={hasta} onChange={(e) => onChange(e.target.value, hasta)} />
        <FilterDate label="Hasta" value={hasta} min={desde} max={hoy} onChange={(e) => onChange(desde, e.target.value)} />
      </div>
      <TabPills
        label="Rango rápido"
        value={preset}
        options={PRESETS}
        onChange={(dias) => onChange(isoMinusDays(dias - 1), hoy)}
      />
    </div>
  );
}

/** Helpers para inicializar rangos desde fuera. */
export const rangoUltimos30 = () => ({ desde: isoMinusDays(29), hasta: isoToday() });
export const rangoUltimos7  = () => ({ desde: isoMinusDays(6),  hasta: isoToday() });
export const rangoUltimos90 = () => ({ desde: isoMinusDays(89), hasta: isoToday() });

export default FiltroFechas;
