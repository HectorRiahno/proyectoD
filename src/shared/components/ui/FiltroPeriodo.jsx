import React from 'react';
import { TabPills } from './Toolbar';

const PERIODOS = [
  { value: 'hoy', label: 'Hoy' },
  { value: 'semana', label: 'Últimos 7 días' },
  { value: 'mes', label: 'Últimos 30 días' },
  { value: 'trimestre', label: 'Últimos 90 días' },
];

/**
 * Selector de período con presets fijos.
 *
 *   <FiltroPeriodo value={periodo} onChange={setPeriodo} />
 */
export function FiltroPeriodo({ value, onChange }) {
  return <TabPills label="Período del reporte" value={value} onChange={onChange} options={PERIODOS} />;
}

export default FiltroPeriodo;
