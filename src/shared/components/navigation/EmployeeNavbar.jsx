import React, { useState, useEffect, useRef } from "react";
import { User, Activity, LogOut, Menu } from "lucide-react";
import { useAuth } from "../../../hooks";
import NotificacionesBell from "./NotificacionesBell";

const ROLE_LABEL = {
  admin:     "Administrador",
  asistente: "Asistente",
  medico:    "Médico",
  cliente:   "Paciente",
};

function EmployeeNavbar({ onMenuClick }) {
  const { usuarioLogueado, esAdmin, logout } = useAuth();
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const userMenuRef = useRef(null);

  const nombreUsuario =
    usuarioLogueado?.nombre_completo
    ?? [usuarioLogueado?.nombres, usuarioLogueado?.apellidos].filter(Boolean).join(" ")
    ?? usuarioLogueado?.nombre
    ?? usuarioLogueado?.email
    ?? "Usuario";
  const nombreCorto = nombreUsuario.split(' ')[0];
  const rolUsuario =
    ROLE_LABEL[usuarioLogueado?.rol_nombre] ?? usuarioLogueado?.rol_nombre ?? "—";

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Cierra la sesión y borra las credenciales (ver logout en AuthContext)
  const handleLogout = () => logout();

  return (
    <header className="w-full bg-white/95 backdrop-blur border-b border-line fixed top-0 left-0 right-0 z-50 h-16">
      <div className="flex items-center justify-between px-3 sm:px-4 lg:px-6 py-3 h-full gap-2">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          {onMenuClick && (
            <button
              type="button"
              onClick={onMenuClick}
              className="lg:hidden inline-flex w-9 h-9 items-center justify-center rounded-lg text-brand-700 hover:bg-brand-50 transition-colors flex-shrink-0"
              aria-label="Abrir menú"
            >
              <Menu size={18} strokeWidth={1.75} />
            </button>
          )}
          <div className="bg-brand-700 p-2 rounded-xl flex-shrink-0">
            <Activity size={20} className="text-white" />
          </div>
          <div className="hidden sm:flex flex-col leading-tight min-w-0">
            <span className="font-bold text-[14px] text-ink-900 truncate">HospitalIS Pro</span>
            <span className="text-[11px] font-medium text-brand-700">Panel de Gestión</span>
          </div>
        </div>

        <div className="flex items-center gap-1 sm:gap-2 flex-shrink-0">
          {esAdmin && <NotificacionesBell />}

          <div className="relative" ref={userMenuRef}>
            <button
              aria-label="Menú de usuario"
              aria-expanded={userMenuOpen}
              onClick={() => setUserMenuOpen(!userMenuOpen)}
              className="flex items-center gap-2 sm:gap-3 text-ink-700 hover:bg-brand-50 px-2 sm:px-3 py-2 rounded-xl transition-colors"
            >
              <div className="grid size-9 shrink-0 place-items-center rounded-lg border border-brand-100 bg-brand-50">
                <User size={16} className="text-brand-700" />
              </div>
              <div className="hidden sm:flex flex-col leading-tight text-left min-w-0">
                <span className="text-[13px] font-bold text-ink-900 truncate max-w-[140px] lg:max-w-[200px]">
                  <span className="md:hidden">{nombreCorto}</span>
                  <span className="hidden md:inline">{nombreUsuario}</span>
                </span>
                <span className="text-[11px] text-brand-700 font-medium truncate">
                  {rolUsuario}
                </span>
              </div>
            </button>

            {userMenuOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white border border-line rounded-lg shadow-lg z-50">
                <div className="sm:hidden border-b border-line p-3">
                  <p className="text-sm font-semibold text-ink-900 wrap-anywhere">{nombreUsuario}</p>
                  <p className="text-xs text-ink-500">{rolUsuario}</p>
                </div>
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-2 px-4 py-2.5 text-left text-red-600 hover:bg-red-50 transition rounded-lg"
                >
                  <LogOut size={16} />
                  Cerrar Sesión
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

export default EmployeeNavbar;
