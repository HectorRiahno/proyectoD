import { Link, useLocation } from "react-router-dom";
// Sólo los iconos del menú: `import * as Icons` metía los ~1500 de lucide en el bundle.
import {
  Calendar, CalendarClock, Clock, LayoutDashboard, Stethoscope, Users,
} from 'lucide-react';

const Icons = {
  Calendar, CalendarClock, Clock, LayoutDashboard, Stethoscope, Users,
};

const medicoSidebarItems = [
  { id: 0, title: "Dashboard",     icon: "LayoutDashboard", path: "/medico" },
  { id: 1, title: "Agenda de hoy", icon: "CalendarClock",   path: "/medico/agenda" },
  { id: 2, title: "Mis citas",     icon: "Calendar",        path: "/medico/citas" },
  { id: 5, title: "Mi horario",    icon: "Clock",           path: "/medico/horario" },
  { id: 3, title: "Mis pacientes", icon: "Users",           path: "/medico/pacientes" },
  { id: 4, title: "Consultas",     icon: "Stethoscope",     path: "/medico/consultas" },
];

function MedicoSidebar() {
  const location = useLocation();

  return (
    <aside className="w-64 bg-white min-h-full px-3 py-4">
      <nav aria-label="Menú médico" className="space-y-0.5">
        <div className="mb-1 px-2.5 text-[11px] font-semibold uppercase tracking-wide text-ink-500">
          Mi trabajo
        </div>
        {medicoSidebarItems.map(({ id, title, icon, path }) => {
          const Icon = Icons[icon];
          const isActive = location.pathname === path;

          return (
            <Link
              key={id}
              to={path}
              aria-current={isActive ? "page" : undefined}
              className={`flex min-h-9 items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-sm transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand-600 ${
                isActive
                  ? "bg-brand-50 font-semibold text-brand-700"
                  : "font-medium text-ink-700 hover:bg-surface hover:text-brand-700"
              }`}
            >
              {Icon && (
                <Icon size={17} strokeWidth={1.75} aria-hidden="true" className="shrink-0" />
              )}
              {title}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}

export default MedicoSidebar;
