import { Link, useLocation } from 'react-router-dom';
import { Anchor } from 'lucide-react';

export const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'All Seafood', to: '/seafood' },
  { label: 'Sassoon Dock', to: '/dock/sassoon-dock', isDock: true },
  { label: 'Mallet Bunder', to: '/dock/mallet-bunder', isDock: true },
  { label: 'Sea Fish', to: '/seafood?category=sea-fish' },
  { label: 'Prawns & Shrimps', to: '/seafood?category=prawns-shrimps' },
  { label: 'Crabs', to: '/seafood?category=crabs' },
  { label: 'Freshwater Fish', to: '/seafood?category=freshwater-fish' },
  { label: "Today's Catch", to: '/todays-catch', isCatch: true },
  { label: 'About & Quality', to: '/about' },
];

export default function NavigationMenu() {
  const { pathname, search } = useLocation();
  const currentFull = `${pathname}${search}`;

  return (
    <nav
      aria-label="Primary seafood navigation"
      className="hidden lg:block border-t border-slate-100 bg-white/95"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ul className="flex items-center justify-between gap-0.5 overflow-x-auto no-scrollbar py-1">
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.to === '/'
                ? pathname === '/'
                : item.to === '/seafood'
                  ? pathname === '/seafood' && !search
                  : currentFull === item.to;

            return (
              <li key={item.to} className="shrink-0">
                <Link
                  to={item.to}
                  className={`relative inline-flex items-center gap-1.5 px-2.5 py-2.5 text-[12.5px] font-medium rounded-lg transition-colors whitespace-nowrap ${
                    isActive
                      ? 'text-deep-ocean font-semibold'
                      : 'text-ink/80 hover:text-ocean hover:bg-light-bg'
                  }`}
                >
                  {item.isCatch && (
                    <span
                      className="w-2 h-2 rounded-full bg-fresh-green animate-pulse"
                      aria-hidden="true"
                    />
                  )}
                  {item.isDock && (
                    <Anchor className="w-3.5 h-3.5 text-aqua shrink-0" aria-hidden="true" />
                  )}
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-2.5 right-2.5 h-0.5 rounded-full bg-aqua" />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
