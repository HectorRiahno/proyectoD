const fieldStyle = 'h-10 min-w-0 max-w-full rounded-lg border border-line bg-white px-3 text-sm text-ink-900 transition-colors focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20';

export function FilterInput({ className = '', ...props }) {
  return <input {...props} className={`${fieldStyle} ${className}`} />;
}

export function FilterSelect({ label, showLabel = false, children, ...props }) {
  const select = (
    <select aria-label={label} {...props} className={fieldStyle}>
      {children}
    </select>
  );

  return showLabel ? <FilterField label={label}>{select}</FilterField> : select;
}

export function FilterDate({ label, ...props }) {
  return <FilterField label={label}><FilterInput type="date" {...props} /></FilterField>;
}

function FilterField({ label, children }) {
  return (
    <label className="flex min-w-0 flex-col gap-1">
      <span className="text-xs font-medium text-ink-500">{label}</span>
      {children}
    </label>
  );
}

export function FilterButton({ pressed, className = '', children, ...props }) {
  const appearance = pressed
    ? 'border-brand-700 bg-brand-700 text-white hover:bg-brand-800'
    : 'border-line bg-white text-ink-700 hover:border-brand-200 hover:bg-brand-50 hover:text-brand-700';

  return (
    <button
      type="button"
      aria-pressed={pressed}
      {...props}
      className={`inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg border px-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 disabled:opacity-60 ${appearance} ${className}`}
    >
      {children}
    </button>
  );
}
