import { Link, useLocation } from "react-router-dom";

export default function SidebarNavigation({ label, home, groups }) {
  const { pathname } = useLocation();

  function renderLink({ title, icon: Icon, path }) {
    const isActive = pathname === path;

    return (
      <Link
        key={path}
        to={path}
        aria-current={isActive ? "page" : undefined}
        className={`flex min-h-9 items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-sm transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand-600 ${
          isActive ? "bg-brand-50 font-semibold text-brand-700" : "font-medium text-ink-700 hover:bg-surface hover:text-brand-700"
        }`}
      >
        <Icon size={17} strokeWidth={1.75} aria-hidden="true" className="shrink-0" />
        {title}
      </Link>
    );
  }

  return (
    <aside className="w-64 bg-white min-h-full px-3 py-4">
      <nav aria-label={label} className="space-y-4">
        {renderLink(home)}
        {groups.map(({ label, items }) => (
          <div key={label}>
            <h2 className="mb-1 px-2.5 text-[11px] font-semibold uppercase tracking-wide text-ink-500">{label}</h2>
            <div className="space-y-0.5">{items.map(renderLink)}</div>
          </div>
        ))}
      </nav>
    </aside>
  );
}
