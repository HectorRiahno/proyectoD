import React from 'react';
import { Plus } from 'lucide-react';
import { FilterButton } from './FilterControls';

/* =====================================================================
   Toolbar — contenedor de filtros / búsqueda / CTA superior de las páginas
   de listado. Reemplaza el patrón inline:
     <div className="bg-white rounded-xl shadow-md p-5 border border-gray-100">
   ===================================================================== */
export function Toolbar({ children, filters, className = '' }) {
  return (
    <div className={`rounded-2xl border border-line bg-white px-4 py-3.5 shadow-[0_1px_2px_rgba(11,18,32,0.04)] ${className}`}>
      <div className="flex flex-wrap items-end gap-3">{children}</div>
      {filters && <div className="mt-3 border-t border-line pt-3">{filters}</div>}
    </div>
  );
}

/**
 * Botón principal "Nuevo X" que vive en el Toolbar.
 * Variantes de color para identificar la sección, pero todas comparten
 * la misma estructura premium (no gradientes saturados).
 *
 *   <AccentButton variant="emerald" icon={UserPlus} onClick={...}>
 *     Nuevo paciente
 *   </AccentButton>
 */
const ACCENT_BTN = {
  blue:    'bg-brand-700 hover:bg-brand-800',
  emerald: 'bg-brand-700 hover:bg-brand-800',
  amber:   'bg-brand-700 hover:bg-brand-800',
  sky:     'bg-brand-700 hover:bg-brand-800',
  violet:  'bg-brand-700 hover:bg-brand-800',
  indigo:  'bg-brand-700 hover:bg-brand-800',
  teal:    'bg-brand-700 hover:bg-brand-800',
  fuchsia: 'bg-brand-700 hover:bg-brand-800',
  rose:    'bg-rose-600 hover:bg-rose-700',
  red:     'bg-red-600 hover:bg-red-700',
  ink:     'bg-brand-700 hover:bg-brand-800',
};

export function AccentButton({
  children, variant = 'ink', icon: Icon = Plus, onClick, type = 'button',
  className = '', disabled = false,
}) {
  const c = ACCENT_BTN[variant] ?? ACCENT_BTN.ink;
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`group inline-flex min-h-10 items-center gap-2 rounded-lg px-4 ${c} text-sm font-medium text-white shadow-[0_1px_2px_rgba(11,18,32,0.10),0_10px_24px_-14px_rgba(11,18,32,0.40)] active:scale-[0.99] transition-all duration-150 disabled:opacity-60 disabled:cursor-not-allowed ${className}`}
    >
      {Icon && <Icon size={15} strokeWidth={2} />}
      {children}
    </button>
  );
}

/**
 * Pestañas tipo segmented-control. Renderiza un grupo de tabs con conteos.
 *
 *   <TabPills
 *     value={filtroEstado}
 *     onChange={setFiltroEstado}
 *     options={[
 *       { value: 'todos',      label: 'Todos',     count: 12 },
 *       { value: 'programada', label: 'Programadas', count: 4 },
 *     ]}
 *   />
 */
export function TabPills({ value, onChange, options, label }) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map(({ value: option, label: text, count, icon: Icon }) => (
        <FilterButton key={option} pressed={option === value} onClick={() => onChange(option)}>
          {Icon && <Icon size={14} strokeWidth={1.75} aria-hidden="true" />}
          {text}
          {count != null && (
            <span className={option === value ? 'text-white/80' : 'text-ink-500'}>({count})</span>
          )}
        </FilterButton>
      ))}
    </div>
  );
}

export default Toolbar;
