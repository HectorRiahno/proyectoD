import { Calendar, CalendarPlus, ClipboardList, FileDown, FileText, LayoutDashboard, Receipt, User } from 'lucide-react';
import SidebarNavigation from './SidebarNavigation';

const home = { title: 'Mi Panel', icon: LayoutDashboard, path: '/cliente' };

const sidebarGroups = [
  {
    label: 'Citas',
    items: [
      { title: 'Mis Citas', icon: Calendar, path: '/cliente/citas' },
      { title: 'Agendar Cita', icon: CalendarPlus, path: '/cliente/agendar' },
    ],
  },
  {
    label: 'Historia clínica',
    items: [
      { title: 'Mi Historial', icon: FileText, path: '/cliente/historial' },
      { title: 'Resultados', icon: ClipboardList, path: '/cliente/resultados' },
      { title: 'Documentos', icon: FileDown, path: '/cliente/documentos' },
    ],
  },
  {
    label: 'Mi cuenta',
    items: [
      { title: 'Mis Facturas', icon: Receipt, path: '/cliente/facturas' },
      { title: 'Mi Perfil', icon: User, path: '/cliente/perfil' },
    ],
  },
];

export default function ClientSidebar() {
  return <SidebarNavigation label="Portal del paciente" home={home} groups={sidebarGroups} />;
}
