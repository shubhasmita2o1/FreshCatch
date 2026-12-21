import { Search, X } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

export default function SearchBar({
  value,
  onChange,
  onSubmitSearch,
  products = [],
  onSelectSuggestion,
  compact = false,
}) {
  const [focused, setFocused] = useState(false);
  const wrapperRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const query = value.trim().toLowerCase();
  const matches = query
    ? products
        .filter(
          (item) =>
            item.name.toLowerCase().includes(query) ||
            item.regionalName.toLowerCase().includes(query) ||
            item.category.toLowerCase().includes(query)
        )
        .slice(0, 5)
    : [];

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setFocused(false);
    onSubmitSearch?.(value);
  };

  return (
    <div ref={wrapperRef} className="relative w-full">
      <form onSubmit={handleFormSubmit} className="relative flex items-center">
        <Search
          className="w-4 h-4 text-ocean/70 absolute left-3.5 pointer-events-none"
          aria-hidden="true"
        />
        <input
          type="search"
          value={value}
          onFocus={() => setFocused(true)}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Search for fish, prawns, crabs..."
          aria-label="Search seafood products"
          className={`w-full bg-light-bg border border-slate-200 hover:border-ocean/40 focus:border-aqua focus:bg-white focus:ring-4 focus:ring-aqua/10 rounded-full pl-10 pr-9 text-sm text-ink placeholder:text-slate-400 outline-none transition-all ${
            compact ? 'py-2' : 'py-2.5'
          }`}
        />
        {value && (
          <button
            type="button"
            onClick={() => onChange('')}
            aria-label="Clear search"
            className="absolute right-3 text-slate-400 hover:text-deep-ocean p-0.5 rounded-full transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </form>

      {focused && query.length > 0 && (
        <div className="absolute left-0 right-0 top-full mt-2 bg-white rounded-2xl shadow-card-hover border border-slate-100 overflow-hidden z-50">
          {matches.length > 0 ? (
            <ul className="divide-y divide-slate-100">
              {matches.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => {
                      setFocused(false);
                      onSelectSuggestion?.(item);
                    }}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-left hover:bg-light-bg transition-colors"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-10 h-10 rounded-lg object-cover shrink-0 bg-slate-100"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-deep-ocean truncate">
                        {item.name}
                      </p>
                      <p className="text-xs text-slate-500 truncate">
                        {item.regionalName} • {item.category}
                      </p>
                    </div>
                    <span className="text-xs font-semibold text-ocean shrink-0">
                      ₹{item.pricePerKg}/kg
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="px-4 py-3 text-xs text-slate-500">
              No matching catch for &ldquo;{value}&rdquo;. Try Pomfret, Surmai, Prawns, or Crab.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
