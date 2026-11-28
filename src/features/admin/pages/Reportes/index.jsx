import React, { useState, lazy, Suspense } from 'react';
import {
  BarChart3, Users, Stethoscope, Clock, Receipt,
  Package, ShieldCheck, UserCheck,
} from 'lucide-react';
import { useAuth } from '../../../../hooks';
import { PageHeader, LoadingState, EmptyState } from '../../../../shared/components/ui';

// Lazy loading de cada sub-reporte — solo se carga el código del tab activo.
const DashboardKPIs       = lazy(() => import('./DashboardKPIs'));
const ReportePacientes    = lazy(() => import('./ReportePacientes'));
const ReporteMedicos      = lazy(() => import('./ReporteMedicos'));
const ReporteHorarios     = lazy(() => import('./ReporteHorarios'));
const ReporteFinanciero   = lazy(() => import('./ReporteFinanciero'));
const ReporteInventario   = lazy(() => import('./ReporteInventario'));
const ReporteAuditoria    = lazy(() => import('./ReporteAuditoria'));
const ReporteUsuarios     = lazy(() => import('./ReporteUsuarios'));

const TABS = [
  { id: 'dashboard',  label: 'Dashboard',  icon: BarChart3,   Component: DashboardKPIs,     desc: 'KPIs y comparativas' },
  { id: 'pacientes',  label: 'Pacientes',  icon: Users,       Component: ReportePacientes,  desc: 'Demografía, frecuentes, inactivos' },
  { id: 'medicos',    label: 'Médicos',    icon: Stethoscope, Component: ReporteMedicos,    desc: 'Productividad y rendimiento' },
  { id: 'horarios',   label: 'Horarios',   icon: Clock,       Component: ReporteHorarios,   desc: 'Ocupación y horas pico' },
  { id: 'financiero', label: 'Financiero', icon: Receipt,     Component: ReporteFinanciero, desc: 'Ingresos, cartera y métodos de pago' },
  { id: 'inventario', label: 'Inventario', icon: Package,     Component: ReporteInventario, desc: 'Stock crítico y más usados' },
  { id: 'auditoria',  label: 'Auditoría',  icon: ShieldCheck, Component: ReporteAuditoria,  desc: 'Eventos del sistema' },
  { id: 'usuarios',   label: 'Usuarios',   icon: UserCheck,   Component: ReporteUsuarios,   desc: 'Cuentas activas e inactivas' },
];

export default function ReportesLayout() {
  const { esAdmin } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');

  if (!esAdmin) {
    return (
      <EmptyState
        icon={ShieldCheck}
        titulo="Acceso restringido"
        descripcion="El módulo de Reportes y Seguimiento es solo para administradores."
      />
    );
  }

  const tab = TABS.find(t => t.id === activeTab) ?? TABS[0];
  const Component = tab.Component;

  return (
    <div className="space-y-6">
      <PageHeader
        titulo="Reportes y seguimiento"
        descripcion={tab.desc}
      />

      {/* Tabs horizontales con scroll en pantallas chicas */}
      <div className="rounded-2xl border border-line bg-white shadow-[0_1px_2px_rgba(11,18,32,0.04)] overflow-hidden">
        <div className="overflow-x-auto">
          <nav className="flex p-1.5 gap-1" role="tablist">
            {TABS.map(t => {
              const Icon = t.icon;
              const activo = t.id === activeTab;
              return (
                <button
                  key={t.id}
                  role="tab"
                  aria-selected={activo}
                  onClick={() => setActiveTab(t.id)}
                  className={[
                    'inline-flex flex-shrink-0 items-center gap-2 px-3.5 py-2 text-[13px] font-medium rounded-lg whitespace-nowrap transition-all duration-150 border',
                    activo
                      ? 'bg-brand-50 text-brand-700 border-brand-100'
                      : 'text-ink-700 border-transparent hover:bg-surface',
                  ].join(' ')}
                >
                  <Icon size={14} strokeWidth={1.75} />
                  {t.label}
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Contenido del tab activo */}
      <Suspense fallback={<LoadingState mensaje={`Cargando ${tab.label.toLowerCase()}…`} />}>
        <Component />
      </Suspense>
    </div>
  );
}
