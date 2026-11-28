import React from 'react';
import { Search } from 'lucide-react';
import { FilterInput } from './FilterControls';

/**
 * Buscador inline con icono — mismo estilo que los inputs del sistema.
 *
 *   <SearchBar
 *     value={search}
 *     onChange={setSearch}
 *     placeholder="Buscar por nombre, documento o email..."
 *   />
 */
export function SearchBar({
  value, onChange, placeholder = 'Buscar…', label = placeholder, className = '',
}) {
  return (
    <div className={`relative min-w-0 grow basis-full sm:basis-48 ${className}`}>
      <Search
        className="absolute left-3.5 top-1/2 -translate-y-1/2 w-[16px] h-[16px] text-ink-500 pointer-events-none"
        strokeWidth={1.75}
        aria-hidden="true"
      />
      <FilterInput
        type="search"
        aria-label={label}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="w-full pl-10 placeholder:text-ink-500"
      />
    </div>
  );
}

export default SearchBar;
