import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { FilterButton, FilterSelect } from './FilterControls';

const PAGE_SIZES = [10, 25, 50];
const frameStyle = 'overflow-hidden rounded-2xl border border-line bg-white shadow-[0_1px_2px_rgba(11,18,32,0.04)]';

/** Pagina las filas que ya pasaron por los filtros del módulo. */
export function TableShell({
  rows, children, resetKey, label, framed = true, className = '', tableClassName = '',
}) {
  const [pagination, setPagination] = useState({ resetKey, page: 1, pageSize: PAGE_SIZES[0] });
  const { pageSize } = pagination;
  const total = rows.length;
  const pageCount = Math.max(1, Math.ceil(total / pageSize));
  const page = resetKey === pagination.resetKey ? Math.min(pagination.page, pageCount) : 1;
  const start = (page - 1) * pageSize;
  const end = Math.min(start + pageSize, total);

  if (resetKey !== pagination.resetKey || page !== pagination.page) {
    setPagination({ resetKey, page, pageSize });
  }

  return (
    <div className={`${framed ? frameStyle : ''} ${className}`}>
      <div className="overflow-x-auto">
        <table className={`w-full ${tableClassName}`}>{children(rows.slice(start, end))}</table>
      </div>
      {total > 0 && (
        <div
          role="group"
          aria-label={label ? `Paginación de ${label}` : 'Paginación de la tabla'}
          className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-surface px-3 py-3 sm:px-5"
        >
          <p className="text-sm tabular-nums text-ink-500" aria-live="polite">
            {start + 1}–{end} de {total}
          </p>
          {(total > PAGE_SIZES[0] || pageSize !== PAGE_SIZES[0]) && (
            <div className="flex flex-wrap items-center gap-2">
              <FilterSelect
                label="Filas por página"
                value={pageSize}
                onChange={(event) => setPagination({ resetKey, page: 1, pageSize: Number(event.target.value) })}
              >
                {PAGE_SIZES.map((size) => <option key={size} value={size}>{size} filas</option>)}
              </FilterSelect>
              <div className="flex items-center gap-2">
                <FilterButton
                  aria-label="Página anterior"
                  disabled={page === 1}
                  onClick={() => setPagination({ resetKey, page: page - 1, pageSize })}
                >
                  <ChevronLeft size={16} aria-hidden="true" />
                </FilterButton>
                <span className="text-sm tabular-nums text-ink-700">Página {page} de {pageCount}</span>
                <FilterButton
                  aria-label="Página siguiente"
                  disabled={page === pageCount}
                  onClick={() => setPagination({ resetKey, page: page + 1, pageSize })}
                >
                  <ChevronRight size={16} aria-hidden="true" />
                </FilterButton>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/** <Thead columnas={['Paciente','Documento','Estado','Acciones']} /> */
export function Thead({ columnas }) {
  return (
    <thead className="bg-surface border-b border-line">
      <tr>
        {columnas.map((col, i) => {
          const isObj = typeof col === 'object' && col !== null;
          const label = isObj ? col.label : col;
          const align = isObj && col.align ? col.align : 'left';
          return (
            <th
              key={i}
              className={`px-5 py-3 text-[10.5px] font-semibold text-ink-500 uppercase tracking-[0.10em] text-${align}`}
            >
              {label}
            </th>
          );
        })}
      </tr>
    </thead>
  );
}

/** Tbody con divisores hairline y hover sutil — para usar dentro de TableShell. */
export function Tbody({ children, className = '' }) {
  return <tbody className={`divide-y divide-line/70 ${className}`}>{children}</tbody>;
}

/** Fila con hover surface — preferible a `hover:bg-brand-50`. */
export function Tr({ children, onClick, className = '' }) {
  return (
    <tr
      onClick={onClick}
      className={`${onClick ? 'cursor-pointer' : ''} hover:bg-surface/70 transition-colors ${className}`}
    >
      {children}
    </tr>
  );
}

export default TableShell;
