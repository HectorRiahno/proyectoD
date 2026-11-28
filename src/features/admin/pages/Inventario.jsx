import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Plus, Package, AlertTriangle, Edit, Trash2,
} from 'lucide-react';
import { useInventario } from '../../../hooks';
import ProductModal from '../inventory/components/ProductModal';
import {
  PageHeader, KPI, ErrorBanner,
  Toolbar, AccentButton, SearchBar, FilterSelect,
  TableShell, Thead, Tbody, Tr,
  IconButton, ActionGroup,
  EmptyState, LoadingState,
} from '../../../shared/components/ui';

export default function Inventario() {
  const {
    medicamentos, categorias, loading, error,
    eliminar: eliminarHook, guardar: guardarHook,
  } = useInventario();
  const [searchTerm, setSearchTerm]     = useState('');
  const [filtroCategoria, setFiltroCategoria] = useState('');
  const [modalOpen, setModalOpen]       = useState(false);
  const [selected, setSelected]         = useState(null);

  // ?highlight=<id_medicamento> — viene de la campana de notificaciones.
  const [searchParams, setSearchParams] = useSearchParams();
  const highlightId = Number(searchParams.get('highlight')) || null;
  const highlightRef = useRef(null);

  useEffect(() => {
    if (!highlightId) return;
    const t = setTimeout(() => {
      setSearchParams(prev => {
        const next = new URLSearchParams(prev);
        next.delete('highlight');
        return next;
      }, { replace: true });
    }, 6000);
    return () => clearTimeout(t);
  }, [highlightId, setSearchParams]);

  useEffect(() => {
    if (highlightId && highlightRef.current) {
      highlightRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [highlightId, loading]);

  const filtered = useMemo(() => {
    const list = medicamentos.filter(m => {
      const term = searchTerm.toLowerCase();
      const matchSearch =
        (m.nombre ?? '').toLowerCase().includes(term) ||
        (m.nombre_generico ?? '').toLowerCase().includes(term) ||
        (m.presentacion ?? '').toLowerCase().includes(term);
      const matchCat = !filtroCategoria || String(m.id_categoria) === filtroCategoria;
      return matchSearch && matchCat;
    });
    if (!highlightId) return list;
    const idx = list.findIndex(m => Number(m.id_medicamento) === highlightId);
    if (idx < 0) {
      const m = medicamentos.find(x => Number(x.id_medicamento) === highlightId);
      return m ? [m, ...list] : list;
    }
    return [list[idx], ...list.slice(0, idx), ...list.slice(idx + 1)];
  }, [medicamentos, searchTerm, filtroCategoria, highlightId]);

  const stockBajo = medicamentos.filter(m => m.stock <= 10).length;
  const nombreCategoria = (m) => m.categoria_medicamento?.nombre ?? '—';

  const handleGuardar = async (formData) => {
    try {
      await guardarHook(selected, formData);
      setModalOpen(false);
      setSelected(null);
    } catch (err) {
      alert('Error al guardar: ' + err.message);
    }
  };

  const handleEliminar = async (id) => {
    if (!window.confirm('¿Eliminar este medicamento?')) return;
    try { await eliminarHook(id); }
    catch (err) { alert('Error: ' + err.message); }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        titulo="Inventario de medicamentos"
        descripcion="Catálogo de medicamentos del sistema"
      >
        <KPI label="Total"      value={loading ? '···' : medicamentos.length} />
        <KPI label="Stock bajo (≤10)" value={loading ? '···' : stockBajo} color={stockBajo > 0 ? 'text-red-600' : 'text-ink-900'} />
        <KPI label="Categorías" value={loading ? '···' : categorias.length} color="text-brand-700" />
      </PageHeader>

      <ErrorBanner msg={error} />

      <Toolbar>
        <SearchBar
          value={searchTerm}
          onChange={setSearchTerm}
          placeholder="Buscar por nombre, genérico o presentación…"
        />

        <FilterSelect
          label="Categoría" value={filtroCategoria}
          onChange={e => setFiltroCategoria(e.target.value)}
        >
          <option value="">Todas las categorías</option>
          {categorias.map(c => (
            <option key={c.id_categoria} value={String(c.id_categoria)}>{c.nombre}</option>
          ))}
        </FilterSelect>

        <AccentButton variant="amber" icon={Plus} onClick={() => { setSelected(null); setModalOpen(true); }}>
          Agregar
        </AccentButton>
      </Toolbar>

      {/* Contenido */}
      {loading ? (
        <LoadingState mensaje="Cargando inventario…" color="amber" />
      ) : filtered.length === 0 ? (
        <EmptyState icon={Package} titulo="No se encontraron medicamentos" descripcion="Ajusta los filtros o agrega un medicamento nuevo." />
      ) : (
        <TableShell rows={filtered} label="medicamentos" resetKey={JSON.stringify([searchTerm, filtroCategoria, highlightId])}>
          {(pageRows) => (
            <>
              <Thead columnas={[
                'Medicamento', 'Categoría', 'Presentación', 'Vía',
                { label: 'Stock',  align: 'right' },
                { label: 'Precio', align: 'right' },
                { label: 'Estado', align: 'center' },
                { label: 'Acciones', align: 'center' },
              ]} />
              <Tbody>
                {pageRows.map((m) => {
                  const destacado = highlightId && Number(m.id_medicamento) === highlightId;
                  return (
                    <tr
                      key={m.id_medicamento}
                      ref={destacado ? highlightRef : null}
                      className={[
                        'transition-colors',
                        destacado
                          ? 'bg-brand-50 ring-2 ring-brand-400 ring-inset'
                          : 'hover:bg-surface/70',
                      ].join(' ')}
                    >
                      <td className="px-5 py-3.5">
                        <p className="text-[13.5px] font-medium text-ink-900">{m.nombre}</p>
                        {m.nombre_generico && <p className="text-[11.5px] text-ink-500 mt-0.5">{m.nombre_generico}</p>}
                      </td>
                      <td className="px-5 py-3.5">
                        <span className="inline-flex text-[11.5px] px-2 py-0.5 bg-brand-50 text-brand-700 border border-brand-100 rounded-md font-medium">
                          {nombreCategoria(m)}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-[12.5px] text-ink-700">
                        {m.presentacion ?? '—'}
                        {m.concentracion && <span className="text-ink-500"> · {m.concentracion}</span>}
                      </td>
                      <td className="px-5 py-3.5 text-[12.5px] text-ink-700">{m.via_administracion ?? '—'}</td>
                      <td className="px-5 py-3.5 text-right">
                        <span className={`text-[13.5px] font-semibold tabular-nums ${m.stock <= 10 ? 'text-red-600' : 'text-ink-900'}`}>
                          {m.stock}
                        </span>
                        {m.stock <= 10 && (
                          <AlertTriangle size={12} className="text-red-500 inline ml-1" strokeWidth={2} />
                        )}
                      </td>
                      <td className="px-5 py-3.5 text-right text-[13.5px] font-semibold text-ink-900 tabular-nums">
                        ${Number(m.precio).toLocaleString('es-CO')}
                      </td>
                      <td className="px-5 py-3.5 text-center">
                        <span className={`inline-flex items-center gap-1.5 text-[11px] px-2 py-0.5 rounded-md font-medium border ${
                          m.activo
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-100'
                            : 'bg-surface text-ink-700 border-line'
                        }`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${m.activo ? 'bg-emerald-500' : 'bg-ink-300'}`} />
                          {m.activo ? 'Activo' : 'Inactivo'}
                        </span>
                      </td>
                      <td className="px-5 py-3.5">
                        <ActionGroup>
                          <IconButton icon={Edit}   tone="brand" title="Editar"   onClick={() => { setSelected(m); setModalOpen(true); }} />
                          <IconButton icon={Trash2} tone="red"   title="Eliminar" onClick={() => handleEliminar(m.id_medicamento)} />
                        </ActionGroup>
                      </td>
                    </tr>
                  );
                })}
              </Tbody>
            </>
          )}
        </TableShell>
      )}

      {modalOpen && (
        <ProductModal
          product={selected}
          categorias={categorias}
          onClose={() => { setModalOpen(false); setSelected(null); }}
          onSave={handleGuardar}
        />
      )}
    </div>
  );
}
