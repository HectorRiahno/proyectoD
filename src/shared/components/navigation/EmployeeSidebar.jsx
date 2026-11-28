import {
  BarChart3, Calendar, Clock, LayoutDashboard, Package, Receipt, Settings, ShieldCheck, Stethoscope, Trash2, UserPlus, Users,
} from 'lucide-react';

import SidebarNavigation from './SidebarNavigation';

const dashboard = { title: "Dashboard", icon: LayoutDashboard, path: "/dashboard" };

const sidebarGroups = [
  {
    label: "Atención al paciente",
    items: [
      { title: "Gestión de Citas", icon: Calendar, path: "/dashboard/citas" },
      { title: "Pacientes",        icon: Users,    path: "/dashboard/pacientes" },
      { title: "Facturación",      icon: Receipt,  path: "/dashboard/facturacion" },
    ],
  },
  {
    label: "Operación clínica",
    items: [
      { title: "Médicos",     icon: Stethoscope, path: "/dashboard/medicos" },
      { title: "Horarios",    icon: Clock,       path: "/dashboard/horarios" },
      { title: "Inventario",  icon: Package,     path: "/dashboard/inventario" },
    ],
  },
  {
    label: "Administración",
    items: [
      { title: "Usuarios",      icon: UserPlus,        path: "/dashboard/usuarios" },
      { title: "Reportes",      icon: BarChart3,       path: "/dashboard/reportes" },
      { title: "Auditoría",     icon: ShieldCheck,     path: "/dashboard/auditoria" },
      { title: "Papelera",      icon: Trash2,          path: "/dashboard/papelera" },
      { title: "Configuración", icon: Settings,        path: "/dashboard/configuracion" },
    ],
  },
];

export default function EmployeeSidebar() {
  return <SidebarNavigation label="Menú de gestión" home={dashboard} groups={sidebarGroups} />;
}
