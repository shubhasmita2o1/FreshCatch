import { X, Fish, Anchor, ChevronRight } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { NAV_ITEMS } from './NavigationMenu';
import SearchBar from './SearchBar';
import LocationSelector from './LocationSelector';
import Logo from './Logo';

export default function MobileNavigation({
  isOpen,
  onClose,
  searchQuery,
  onSearchChange,
  onSubmitSearch,
  products,
  onSelectSuggestion,
  location,
  onLocationChange,
}) {
  const { pathname, search } = useLocation();
  const currentFull = `${pathname}${search}`;

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden flex"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation menu"
    >
      <div
        className="fixed inset-0 bg-deep-ocean/50 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative w-full max-w-xs bg-white h-full shadow-2xl flex flex-col overflow-y-auto z-10">
        <div className="flex items-center justify-between px-4 py-4 border-b border-slate-100">
          <Logo />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="p-2 rounded-xl text-slate-500 hover:text-deep-ocean hover:bg-light-bg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 space-y-4 border-b border-slate-100">
          <SearchBar
            value={searchQuery}
            onChange={onSearchChange}
            onSubmitSearch={(q) => {
              onSubmitSearch(q);
              onClose();
            }}
            products={products}
            onSelectSuggestion={(item) => {
              onSelectSuggestion(item);
              onClose();
            }}
            compact
          />
          <div>
            <LocationSelector location={location} onLocationChange={onLocationChange} />
          </div>
        </div>

        <div className="p-3 flex-1">
          <p className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Pages &amp; Catch Harbours
          </p>
          <ul className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const active =
                item.to === '/'
                  ? pathname === '/'
                  : item.to === '/seafood'
                    ? pathname === '/seafood' && !search
                    : currentFull === item.to;
              return (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    onClick={onClose}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                      active
                        ? 'bg-aqua/15 text-deep-ocean font-semibold'
                        : 'text-ink hover:bg-light-bg'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      {item.isDock ? (
                        <Anchor className="w-4 h-4 text-aqua" aria-hidden="true" />
                      ) : (
                        <Fish className="w-4 h-4 text-ocean/70" aria-hidden="true" />
                      )}
                      {item.label}
                    </span>
                    <ChevronRight className="w-4 h-4 text-slate-400" aria-hidden="true" />
                  </Link>
                </li>
              );
            })}
            <li>
              <Link
                to="/support"
                onClick={onClose}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium text-ink hover:bg-light-bg transition-colors"
              >
                <span className="flex items-center gap-2.5">
                  <Fish className="w-4 h-4 text-ocean/70" aria-hidden="true" />
                  Support &amp; FAQs
                </span>
                <ChevronRight className="w-4 h-4 text-slate-400" aria-hidden="true" />
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
