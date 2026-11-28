import React, { Suspense, useState, useEffect } from "react";
import { LoadingState } from '../components/ui/States';
import { Outlet, useLocation } from "react-router-dom";
import EmployeeNavbar from "../components/navigation/EmployeeNavbar";
import EmployeeSidebar from "../components/navigation/EmployeeSidebar";

export default function EmployeeLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  useEffect(() => { setSidebarOpen(false); }, [location.pathname]);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setSidebarOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div className="min-h-screen bg-surface text-ink-900">
      <div className="fixed top-0 left-0 right-0 z-50 h-16">
        <EmployeeNavbar onMenuClick={() => setSidebarOpen(o => !o)} />
      </div>

      {sidebarOpen && (
        <button
          type="button"
          aria-label="Cerrar menú"
          onClick={() => setSidebarOpen(false)}
          className="lg:hidden fixed inset-0 top-16 z-30 bg-ink-900/40 backdrop-blur-[2px] motion-safe:animate-[hp-fade-up_0.15s_ease-out]"
        />
      )}

      <div className="pt-16">
        <div
          className={[
            'fixed left-0 top-16 w-64 h-[calc(100vh-4rem)] bg-white border-r border-line overflow-y-auto overflow-x-hidden z-40',
            'transition-transform duration-200 ease-out',
            sidebarOpen ? 'translate-x-0' : '-translate-x-full',
            'lg:translate-x-0',
          ].join(' ')}
        >
          <EmployeeSidebar />
        </div>

        <div className="lg:ml-64 min-h-[calc(100vh-4rem)]">
          <main className="px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
            <Suspense fallback={<LoadingState />}>
              <Outlet />
            </Suspense>
          </main>
        </div>
      </div>
    </div>
  );
}
