import React from 'react';

/** Encabezado de módulo con descripción e indicadores opcionales. */
export function PageHeader({
  titulo, descripcion, children,
}) {
  return (
    <header className="relative overflow-hidden rounded-2xl border border-line bg-white px-5 sm:px-7 py-5 sm:py-7 shadow-[0_1px_2px_rgba(11,18,32,0.04)]">
      <div className="relative flex flex-wrap items-start justify-between gap-4 sm:gap-6">
        <div className="min-w-0 flex-1">
          <h1 className="text-[22px] sm:text-[28px] leading-[1.15] font-semibold tracking-[-0.022em] text-ink-900">
            {titulo}
          </h1>
          {descripcion && (
            <p className="mt-1.5 text-[12.5px] sm:text-[13.5px] text-ink-500">{descripcion}</p>
          )}
        </div>
        {children && (
          <div className="flex flex-wrap items-stretch gap-3">{children}</div>
        )}
      </div>
    </header>
  );
}

/**
 * KPI usado dentro de PageHeader. Refactor: pasa de números blancos sobre
 * gradient a píldora monocroma con label + value, separadas por divisor.
 *
 *   <KPI label="Total" value={42} />
 *   <KPI label="Por cobrar" value={fmtMoney(1500000)} mono color="text-emerald-600" />
 */
export function KPI({ label, value, color = 'text-ink-900', mono = false }) {
  return (
    <div className="flex flex-col justify-center min-w-[88px] px-3.5 py-1 border-l border-line first:border-l-0 first:pl-0">
      <p className="text-[10.5px] uppercase tracking-[0.10em] font-medium text-ink-500">{label}</p>
      <p className={`mt-0.5 text-[20px] font-semibold tracking-tight tabular-nums leading-none ${color} ${mono ? 'font-mono text-[18px]' : ''}`}>
        {value}
      </p>
    </div>
  );
}

export default PageHeader;
